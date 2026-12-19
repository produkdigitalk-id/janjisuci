import InvitationBuilder from "@/components/InvitationBuilder";
import { blankInvitation } from "@/lib/invitation";
import { PageHeader } from "@/components/ui";

export default function NewInvitationPage() {
  return (
    <>
      <PageHeader
        title="Create Invitation"
        description="Isi setiap bagian di bawah — undangan bisa disimpan sebagai draft dan dilanjutkan kapan saja."
      />
      <InvitationBuilder initial={blankInvitation()} />
    </>
  );
}
