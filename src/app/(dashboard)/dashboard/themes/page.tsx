import ThemeSettings from "@/components/ThemeSettings";
import { PageHeader } from "@/components/ui";
import { getMyInvitations } from "@/lib/queries";

export default async function ThemesPage() {
  const invitations = await getMyInvitations();
  return (
    <>
      <PageHeader title="Theme Settings"
        description="Empat tema elegan untuk empat kepribadian pasangan." />
      <ThemeSettings invitations={invitations} />
    </>
  );
}
