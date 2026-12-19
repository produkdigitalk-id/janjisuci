import GiftSettings from "@/components/GiftSettings";
import { DataTable, PageHeader, StatCard } from "@/components/ui";
import { getGiftConfirmations, getMyInvitations } from "@/lib/queries";
import { formatDateID, formatNumber } from "@/lib/utils";

export default async function GiftsPage() {
  const [invitations, confirmations] = await Promise.all([getMyInvitations(), getGiftConfirmations()]);
  const gifts = invitations.flatMap((i) => i.gifts);
  const total = confirmations.reduce((sum, c) => sum + c.amount, 0);

  return (
    <>
      <PageHeader title="Digital Gift Settings"
        description="Atur amplop digital dan pantau konfirmasi pengiriman hadiah dari tamu." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Amplop Aktif" value={String(gifts.length)} hint="rekening & e-wallet" />
        <StatCard label="Konfirmasi Hadiah" value={String(confirmations.length)} hint="pengiriman tercatat" />
        <StatCard label="Total Diterima" value={`Rp${formatNumber(total)}`} hint="dari konfirmasi tamu" />
      </div>
      <GiftSettings initial={gifts} />
      <h2 className="mb-4 mt-10 font-serif text-2xl font-bold">Konfirmasi Hadiah Terbaru</h2>
      <DataTable columns={["Pengirim", "Nominal", "Metode", "Catatan", "Tanggal"]} empty={confirmations.length === 0}>
        {confirmations.map((c) => (
          <tr key={c.id} className="hover:bg-cream/60">
            <td className="px-5 py-3.5 font-semibold">{c.name}</td>
            <td className="px-5 py-3.5">Rp{formatNumber(c.amount)}</td>
            <td className="px-5 py-3.5 text-stone-500">{c.method}</td>
            <td className="px-5 py-3.5 text-stone-500">{c.note || "—"}</td>
            <td className="px-5 py-3.5 text-stone-500">{formatDateID(c.createdAt.slice(0, 10))}</td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
