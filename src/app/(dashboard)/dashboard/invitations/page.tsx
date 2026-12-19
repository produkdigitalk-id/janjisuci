import Link from "next/link";
import { PlusCircle } from "lucide-react";
import InvitationCard from "@/components/InvitationCard";
import { EmptyState, PageHeader } from "@/components/ui";
import { getMyInvitations } from "@/lib/queries";

export default async function InvitationsPage() {
  const invitations = await getMyInvitations();
  return (
    <>
      <PageHeader
        title="Invitations"
        description="Kelola semua undangan pernikahan digital kamu dalam satu tempat."
        action={
          <Link href="/dashboard/invitations/new" className="btn-gold">
            <PlusCircle size={16} /> Create Invitation
          </Link>
        }
      />
      {invitations.length === 0 ? (
        <div className="card">
          <EmptyState
            title="Belum ada undangan"
            description="Buat undangan pertamamu dan bagikan linknya ke tamu undangan."
            action={<Link href="/dashboard/invitations/new" className="btn-gold mt-3">Buat Undangan</Link>}
          />
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {invitations.map((inv) => <InvitationCard key={inv.id} invitation={inv} />)}
        </div>
      )}
    </>
  );
}
