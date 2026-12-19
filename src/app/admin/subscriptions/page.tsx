import { DataTable, PageHeader, StatCard, StatusBadge } from "@/components/ui";
import { seedAdminUsers } from "@/lib/seed";

export default function AdminSubscriptionsPage() {
  const premium = seedAdminUsers.filter((u) => u.plan === "premium").length;
  const business = seedAdminUsers.filter((u) => u.plan === "business").length;
  return (
    <>
      <PageHeader title="Subscriptions"
        description="Distribusi paket dan langganan aktif pengguna." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="FREE" value="892" hint="pengguna" />
        <StatCard label="PREMIUM" value={String(341 + premium)} hint="pengguna berbayar" trend={17} />
        <StatCard label="BUSINESS" value={String(51 + business)} hint="WO & vendor" trend={9} />
      </div>
      <DataTable columns={["Pengguna", "Paket", "Undangan", "Bergabung"]}>
        {seedAdminUsers.map((u) => (
          <tr key={u.id} className="hover:bg-cream/60">
            <td className="px-5 py-3.5">
              <p className="font-semibold">{u.name}</p>
              <p className="text-xs text-stone-400">{u.email}</p>
            </td>
            <td className="px-5 py-3.5"><StatusBadge status={u.plan} /></td>
            <td className="px-5 py-3.5">{u.invitations}</td>
            <td className="px-5 py-3.5 text-stone-500">{u.joinedAt}</td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
