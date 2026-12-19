import { NextResponse } from "next/server";
import { PLANS } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSnapTransaction, isMidtransConfigured } from "@/lib/midtrans";

export async function POST(req: Request) {
  if (!isMidtransConfigured) {
    return NextResponse.json(
      { error: "Pembayaran belum aktif. Admin perlu memasang kunci Midtrans terlebih dahulu." },
      { status: 503 }
    );
  }
  const supabase = await createClient();
  const admin = createAdminClient();
  if (!supabase || !admin) {
    return NextResponse.json({ error: "Supabase belum terkonfigurasi." }, { status: 503 });
  }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Silakan login dulu." }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const plan = PLANS.find((p) => p.id === body.plan && p.amount > 0);
  if (!plan) return NextResponse.json({ error: "Paket tidak valid." }, { status: 400 });

  const { data: profile } = await admin
    .from("profiles").select("full_name, email").eq("id", user.id).single();

  const orderId = `JS-${plan.id.toUpperCase()}-${Date.now()}-${user.id.slice(0, 8)}`;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

  const { error: insertError } = await admin.from("payments").insert({
    user_id: user.id,
    order_id: orderId,
    plan: plan.id,
    amount: plan.amount,
    status: "pending",
  });
  if (insertError) {
    return NextResponse.json({ error: `Gagal mencatat pembayaran: ${insertError.message}` }, { status: 500 });
  }

  try {
    const snap = await createSnapTransaction({
      orderId,
      amount: plan.amount,
      planName: plan.name,
      customerName: profile?.full_name || user.email || "Pelanggan JanjiSuci",
      customerEmail: profile?.email || user.email || "",
      finishUrl: `${siteUrl}/dashboard/subscription?payment=finish&order=${orderId}`,
    });
    await admin.from("payments").update({ snap_token: snap.token }).eq("order_id", orderId);
    return NextResponse.json({ token: snap.token, redirectUrl: snap.redirectUrl, orderId });
  } catch (e) {
    await admin.from("payments").update({ status: "failed" }).eq("order_id", orderId);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Gagal membuat transaksi Midtrans." },
      { status: 502 }
    );
  }
}
