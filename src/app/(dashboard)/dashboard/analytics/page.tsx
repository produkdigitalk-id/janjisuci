import { Eye, Gift, MessageSquareHeart, Percent } from "lucide-react";
import AnalyticsChart from "@/components/AnalyticsChart";
import { DataTable, PageHeader, StatCard } from "@/components/ui";
import { getGiftConfirmations, getGuestMessages, getMyInvitations, getRsvps } from "@/lib/queries";
import { seedViewsSeries } from "@/lib/seed";
import { formatNumber } from "@/lib/utils";

export default async function AnalyticsPage() {
  const [invitations, rsvps, messages, gifts] = await Promise.all([
    getMyInvitations(), getRsvps(), getGuestMessages(undefined, true), getGiftConfirmations(),
  ]);
  const views = invitations.reduce((sum, i) => sum + i.views, 0);
  const conversion = views ? ((rsvps.length / views) * 100).toFixed(1) : "0";

  return (
    <>
      <PageHeader title="Analytics"
        description="Performa undanganmu: kunjungan, konversi RSVP, ucapan, dan hadiah." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Invitation Views" value={formatNumber(views)} hint="total kunjungan" trend={38}
          icon={<Eye size={18} />} />
        <StatCard label="RSVP Conversion Rate" value={`${conversion}%`}
          hint={`${rsvps.length} RSVP dari ${formatNumber(views)} kunjungan`} icon={<Percent size={18} />} />
        <StatCard label="Message Count" value={String(messages.filter((m) => !m.hidden).length)}
          hint="ucapan tampil" trend={12} icon={<MessageSquareHeart size={18} />} />
        <StatCard label="Gift Confirmations" value={String(gifts.length)}
          hint={`Rp${formatNumber(gifts.reduce((s, g) => s + g.amount, 0))} tercatat`}
          icon={<Gift size={18} />} />
      </div>

      <section className="card mt-6 p-6">
        <h2 className="mb-4 font-serif text-xl font-bold">Tren Kunjungan &amp; RSVP</h2>
        <AnalyticsChart data={seedViewsSeries} />
      </section>

      <h2 className="mb-4 mt-10 font-serif text-2xl font-bold">Performa per Undangan</h2>
      <DataTable columns={["Undangan", "Status", "Kunjungan", "RSVP", "Ucapan", "Konversi"]}>
        {invitations.map((inv) => {
          const invRsvps = rsvps.filter((r) => r.invitationId === inv.id).length;
          const invMessages = messages.filter((m) => m.invitationId === inv.id && !m.hidden).length;
          return (
            <tr key={inv.id} className="hover:bg-cream/60">
              <td className="px-5 py-3.5">
                <p className="font-semibold">{inv.title}</p>
                <p className="text-xs text-stone-400">/invite/{inv.slug}</p>
              </td>
              <td className="px-5 py-3.5 capitalize text-stone-500">{inv.status}</td>
              <td className="px-5 py-3.5">{formatNumber(inv.views)}</td>
              <td className="px-5 py-3.5">{invRsvps}</td>
              <td className="px-5 py-3.5">{invMessages}</td>
              <td className="px-5 py-3.5">
                {inv.views ? `${((invRsvps / inv.views) * 100).toFixed(1)}%` : "—"}
              </td>
            </tr>
          );
        })}
      </DataTable>
    </>
  );
}
