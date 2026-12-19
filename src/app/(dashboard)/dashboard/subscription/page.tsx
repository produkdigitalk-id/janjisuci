import PricingCard from "@/components/PricingCard";
import { PageHeader } from "@/components/ui";
import { PLANS } from "@/lib/plans";
import { DEMO_USER } from "@/lib/seed";

export default function SubscriptionPage() {
  return (
    <>
      <PageHeader title="Subscription"
        description={`Paket kamu saat ini: ${DEMO_USER.plan.toUpperCase()}. Naik kelas untuk tema premium, amplop digital, dan white label.`} />
      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} current={plan.id === DEMO_USER.plan} />
        ))}
      </div>
      <section className="card mt-8 p-6">
        <h2 className="font-serif text-xl font-bold">Riwayat Langganan</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex flex-wrap justify-between gap-2 border-b border-stone-50 pb-3">
            <span><strong>PREMIUM</strong> — Undangan Rania &amp; Fajar</span>
            <span className="text-stone-400">1 Des 2026 · Rp149.000 · Lunas</span>
          </li>
          <li className="flex flex-wrap justify-between gap-2">
            <span><strong>FREE</strong> — Akun dibuat</span>
            <span className="text-stone-400">20 Nov 2026 · Rp0</span>
          </li>
        </ul>
        <p className="mt-4 text-xs text-stone-400">
          Pembayaran production dapat dihubungkan ke Midtrans/Xendit; status paket tersimpan
          di tabel <code>subscriptions</code> Supabase.
        </p>
      </section>
    </>
  );
}
