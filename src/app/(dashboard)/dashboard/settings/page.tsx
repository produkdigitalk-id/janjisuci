import AccountSettings from "@/components/AccountSettings";
import { PageHeader } from "@/components/ui";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Account Settings" description="Profil, keamanan, dan preferensi akun kamu." />
      <AccountSettings />
    </>
  );
}
