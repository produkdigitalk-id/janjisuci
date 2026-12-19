import { DataTable, PageHeader, StatusBadge } from "@/components/ui";
import { seedAdminUsers } from "@/lib/seed";

export default function AdminUsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Seluruh pengguna terdaftar di platform JanjiSuci." />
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
