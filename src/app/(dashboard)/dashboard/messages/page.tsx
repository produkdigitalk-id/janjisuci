import MessageManager from "@/components/MessageManager";
import { PageHeader } from "@/components/ui";
import { getGuestMessages } from "@/lib/queries";

export default async function MessagesPage() {
  const messages = await getGuestMessages(undefined, true);
  return (
    <>
      <PageHeader title="Guest Messages"
        description="Ucapan dan doa dari tamu. Sembunyikan ucapan yang tidak pantas dalam satu klik." />
      <MessageManager messages={messages} />
    </>
  );
}
