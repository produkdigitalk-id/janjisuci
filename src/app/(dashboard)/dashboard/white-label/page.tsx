import WhiteLabelSettings from "@/components/WhiteLabelSettings";
import { PageHeader } from "@/components/ui";

export default function WhiteLabelPage() {
  return (
    <>
      <PageHeader title="White Label"
        description="Jadikan JanjiSuci produk brand kamu sendiri — untuk WO, vendor, dan reseller." />
      <WhiteLabelSettings />
    </>
  );
}
