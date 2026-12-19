import Link from "next/link";
import { CreditCard, Eye, LayoutTemplate, Users } from "lucide-react";
import AnalyticsChart from "@/components/AnalyticsChart";
import { DataTable, PageHeader, StatCard, StatusBadge } from "@/components/ui";
import { getMyInvitations } from "@/lib/queries";
import { seedAdminUsers, seedViewsSeries } from "@/lib/seed";
import { formatNumber } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const invitations = await getMyInvitations();
  const totalViews = invitations.reduce((s, i) => s + i.views, 0);
  return (
    <>
      <PageHeader title="Admin Panel"
        description="Pantau seluruh pengguna, undangan, dan langganan platform JanjiSuci." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Users" value={formatNumber(1284)} hint="+96 bulan ini" trend={14}
          icon={<Users size={18} />} />
        <StatCard label="Total Invitations" value={formatNumber(2417)} hint="1.932 terbit" trend={21}
          icon={<LayoutTemplate size={18} />} />
        <StatCard label="Invitation Views" value={formatNumber(totalViews * 412)} hint="30 hari terakhir"
          trend={38} icon={<Eye size={18} />} />
        <StatCard label="Pendapatan Bulan Ini" value="Rp48,6jt" hint="premium + business" trend={17}
          icon={<CreditCard size={18} />} />
      </div>
      <section className="card mt-6 p-6">
        <h2 className="mb-4 font-serif text-xl font-bold">Pertumbuhan Platform</h2>
        <AnalyticsChart data={seedViewsSeries} />
      </section>
      <div className="mb-4 mt-10 flex items-center justify-between">
        <h2 className="font-serif text-2xl font-bold">Pengguna Terbaru</h2>
        <Link href="/admin/users" className="text-sm font-semibold text-gold-dark hover:underline">
          Semua Pengguna →
        </Link>
      </div>
      <DataTable columns={["Pengguna", "Email", "Paket", "Undangan", "Bergabung"]}>
        {seedAdminUsers.map((u) => (
          <tr key={u.id} className="hover:bg-cream/60">
            <td className="px-5 py-3.5 font-semibold">{u.name}</td>
            <td className="px-5 py-3.5 text-stone-500">{u.email}</td>
            <td className="px-5 py-3.5"><StatusBadge status={u.plan} /></td>
            <td className="px-5 py-3.5">{u.invitations}</td>
            <td className="px-5 py-3.5 text-stone-500">{u.joinedAt}</td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
