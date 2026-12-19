import { createHash } from "crypto";

/** Midtrans Snap — server only. Sandbox bila MIDTRANS_IS_PRODUCTION != "true". */
export const midtransIsProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";

export const isMidtransConfigured = Boolean(
  process.env.MIDTRANS_SERVER_KEY && process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY
);

const snapBase = midtransIsProduction
  ? "https://app.midtrans.com"
  : "https://app.sandbox.midtrans.com";

export async function createSnapTransaction(params: {
  orderId: string;
  amount: number;
  planName: string;
  customerName: string;
  customerEmail: string;
  finishUrl: string;
}): Promise<{ token: string; redirectUrl: string }> {
  const serverKey = process.env.MIDTRANS_SERVER_KEY!;
  const res = await fetch(`${snapBase}/snap/v1/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Basic ${Buffer.from(`${serverKey}:`).toString("base64")}`,
    },
    body: JSON.stringify({
      transaction_details: { order_id: params.orderId, gross_amount: params.amount },
      item_details: [
        { id: params.planName.toLowerCase(), name: `JanjiSuci ${params.planName}`, price: params.amount, quantity: 1 },
      ],
      customer_details: { first_name: params.customerName, email: params.customerEmail },
      callbacks: { finish: params.finishUrl },
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) {
    throw new Error(`Midtrans menolak transaksi (${res.status}): ${JSON.stringify(data).slice(0, 300)}`);
  }
  return { token: data.token, redirectUrl: data.redirect_url };
}

/** Verifikasi signature notifikasi Midtrans: sha512(order_id+status_code+gross_amount+server_key). */
export function verifyMidtransSignature(n: {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
}): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey || !n.order_id || !n.status_code || !n.gross_amount || !n.signature_key) return false;
  const expected = createHash("sha512")
    .update(`${n.order_id}${n.status_code}${n.gross_amount}${serverKey}`)
    .digest("hex");
  return expected === n.signature_key;
}
