import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InvitationView from "@/components/InvitationView";
import { getGuestMessages, getInvitationBySlug } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await getInvitationBySlug(slug);
  if (!invitation) return { title: "Undangan tidak ditemukan — JanjiSuci" };
  return {
    title: `${invitation.title} — JanjiSuci`,
    description: `Undangan pernikahan ${invitation.couple.brideName} & ${invitation.couple.groomName}.`,
    openGraph: {
      title: invitation.title,
      images: invitation.couple.coverImage ? [invitation.couple.coverImage] : [],
    },
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { slug } = await params;
  const { to } = await searchParams;
  const invitation = await getInvitationBySlug(slug);
  if (!invitation) notFound();
  const messages = await getGuestMessages(invitation.id);
  return (
    <InvitationView
      invitation={invitation}
      guestName={to?.trim() ?? ""}
      messages={messages}
    />
  );
}
