import RepairGuide, { guideMetadata } from "@/app/lib/RepairGuide";

export const metadata = guideMetadata("en-IN");

export default function Page() {
  return <RepairGuide locale="en-IN" />;
}
