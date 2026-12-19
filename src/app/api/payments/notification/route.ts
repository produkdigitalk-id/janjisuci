import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { verifyMidtransSignature } from "@/lib/midtrans";

/**
 * Webhook notifikasi Midtrans.
 * Daftarkan URL ini di dashboard Midtrans: Settings > Configuration >
 * Payment Notification URL = https://<domain>/api/payments/notification
 */
export async function POST(req: Request) {
  const n = await req.json().catch(() => null);
  if (!n?.order_id) return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  if (!verifyMidtransSignature(n)) {
    return NextResponse.json({ error: "Signature tidak valid." }, { status: 403 });
  }
  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "Server belum terkonfigurasi." }, { status: 503 });

  const { data: payment } = await admin
    .from("payments").select("*").eq("order_id", n.order_id).single();
  if (!payment) return NextResponse.json({ error: "Order tidak ditemukan." }, { status: 404 });
  if (Number(n.gross_amount) !== payment.amount) {
    return NextResponse.json({ error: "Nominal tidak cocok." }, { status: 400 });
  }

  const txStatus: string = n.transaction_status;
  const fraud: string = n.fraud_status || "accept";
  let status: string = payment.status;
  if (txStatus === "settlement" || (txStatus === "capture" && fraud === "accept")) status = "paid";
  else if (txStatus === "expire") status = "expired";
  else if (txStatus === "cancel") status = "cancelled";
  else if (txStatus === "deny" || txStatus === "failure") status = "failed";
  else if (txStatus === "pending") status = "pending";

  await admin.from("payments").update({
    status,
    payment_type: n.payment_type || null,
    midtrans_transaction_id: n.transaction_id || null,
    raw_notification: n,
    paid_at: status === "paid" ? new Date().toISOString() : payment.paid_at,
    updated_at: new Date().toISOString(),
  }).eq("order_id", n.order_id);

  if (status === "paid" && payment.status !== "paid") {
    const periodEnd = payment.plan === "business"
      ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      : null; // premium: sekali bayar, tanpa masa berakhir
    const { data: existing } = await admin
      .from("subscriptions").select("id").eq("user_id", payment.user_id)
      .order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (existing) {
      await admin.from("subscriptions")
        .update({ plan: payment.plan, status: "active", current_period_end: periodEnd })
        .eq("id", existing.id);
    } else {
      await admin.from("subscriptions").insert({
        user_id: payment.user_id, plan: payment.plan, status: "active",
        current_period_end: periodEnd,
      });
    }
  }

  return NextResponse.json({ ok: true, status });
}
