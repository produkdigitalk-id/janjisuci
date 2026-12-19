import RsvpManager from "@/components/RsvpManager";
import { PageHeader } from "@/components/ui";
import { getRsvps } from "@/lib/queries";

export default async function RsvpPage() {
  const rsvps = await getRsvps();
  return (
    <>
      <PageHeader title="RSVP Management"
        description="Konfirmasi kehadiran tamu dari semua undangan kamu, terpusat di sini." />
      <RsvpManager rsvps={rsvps} />
    </>
  );
}
