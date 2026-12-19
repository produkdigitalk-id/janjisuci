import Link from "next/link";
import { DataTable, PageHeader, StatusBadge } from "@/components/ui";
import { getMyInvitations } from "@/lib/queries";
import { formatNumber } from "@/lib/utils";

export default async function AdminInvitationsPage() {
  const invitations = await getMyInvitations();
  return (
    <>
      <PageHeader title="All Invitations"
        description="Moderasi undangan dari seluruh pengguna platform." />
      <DataTable columns={["Undangan", "Tema", "Status", "Kunjungan", "Aksi"]}>
        {invitations.map((inv) => (
          <tr key={inv.id} className="hover:bg-cream/60">
            <td className="px-5 py-3.5">
              <p className="font-semibold">{inv.title}</p>
              <p className="text-xs text-stone-400">/invite/{inv.slug}</p>
            </td>
            <td className="px-5 py-3.5 capitalize text-stone-500">{inv.theme.replaceAll("-", " ")}</td>
            <td className="px-5 py-3.5"><StatusBadge status={inv.status} /></td>
            <td className="px-5 py-3.5">{formatNumber(inv.views)}</td>
            <td className="px-5 py-3.5">
              <Link href={`/invite/${inv.slug}`} target="_blank"
                className="font-semibold text-gold-dark hover:underline">Lihat</Link>
            </td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
