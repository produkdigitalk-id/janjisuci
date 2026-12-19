import { notFound } from "next/navigation";
import InvitationBuilder from "@/components/InvitationBuilder";
import { PageHeader } from "@/components/ui";
import { getMyInvitations } from "@/lib/queries";

export default async function EditInvitationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invitations = await getMyInvitations();
  const invitation = invitations.find((i) => i.id === id);
  if (!invitation) notFound();
  return (
    <>
      <PageHeader title="Edit Invitation" description={invitation.title} />
      <InvitationBuilder initial={invitation} />
    </>
  );
}
