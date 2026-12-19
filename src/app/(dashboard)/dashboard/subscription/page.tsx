import PricingCard from "@/components/PricingCard";
import CheckoutButton from "@/components/CheckoutButton";
import { PageHeader } from "@/components/ui";
import { PLANS } from "@/lib/plans";
import { DEMO_USER } from "@/lib/seed";
import { createClient } from "@/lib/supabase/server";

export default async function SubscriptionPage() {
  let currentPlan: string = DEMO_USER.plan;
  let payments: { order_id: string; plan: string; amount: number; status: string; created_at: string }[] = [];

  const supabase = await createClient();
  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: sub } = await supabase
        .from("subscriptions").select("plan").eq("user_id", user.id)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (sub?.plan) currentPlan = sub.plan;
      const { data: rows } = await supabase
        .from("payments").select("order_id, plan, amount, status, created_at")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(10);
      payments = rows || [];
    }
  }

  const statusLabel: Record<string, string> = {
    paid: "Lunas", pending: "Menunggu pembayaran", failed: "Gagal",
    expired: "Kedaluwarsa", cancelled: "Dibatalkan",
  };

  return (
    <>
      <PageHeader title="Subscription"
        description={`Paket kamu saat ini: ${currentPlan.toUpperCase()}. Naik kelas untuk tema premium, amplop digital, dan white label.`} />
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.id} className="flex flex-col">
            <PricingCard plan={plan} current={plan.id === currentPlan} />
            {plan.amount > 0 && plan.id !== currentPlan && (
              <CheckoutButton planId={plan.id} planName={plan.name} />
            )}
          </div>
        ))}
      </div>
      <section className="card mt-8 p-6">
        <h2 className="font-serif text-xl font-bold">Riwayat Pembayaran</h2>
        {payments.length === 0 ? (
          <p className="mt-4 text-sm text-stone-400">
            Belum ada pembayaran. Klik Upgrade pada paket Premium atau Business untuk membayar
            lewat QRIS, e-wallet, atau transfer bank.
          </p>
        ) : (
          <ul className="mt-4 space-y-3 text-sm">
            {payments.map((p) => (
              <li key={p.order_id} className="flex flex-wrap justify-between gap-2 border-b border-stone-50 pb-3">
                <span><strong>{p.plan.toUpperCase()}</strong> — {p.order_id}</span>
                <span className="text-stone-400">
                  {new Date(p.created_at).toLocaleDateString("id-ID")} · Rp{p.amount.toLocaleString("id-ID")} · {statusLabel[p.status] || p.status}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-stone-400">
          Pembayaran diproses aman oleh Midtrans. Paket aktif otomatis setelah pembayaran terkonfirmasi.
        </p>
      </section>
    </>
  );
}
