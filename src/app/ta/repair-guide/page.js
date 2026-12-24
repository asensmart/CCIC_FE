import RepairGuide, { guideMetadata } from "@/app/lib/RepairGuide";

export const metadata = guideMetadata("ta-IN");

export default function Page() {
  return <RepairGuide locale="ta-IN" />;
}
