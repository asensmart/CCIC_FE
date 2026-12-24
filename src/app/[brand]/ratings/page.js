import ReadingLinks from "@/app/lib/ReadingLinks";
import Ratings from "@/app/components/shared/rating/Ratings";
import { brandSection, SectionIntro } from "@/app/lib/BrandSection";

export async function generateMetadata({ params }) {
  return (await brandSection(params, "ratings")).metadata;
}

export default async function Page({ params }) {
  const info = await brandSection(params, "ratings");
  return (
    <>
      <SectionIntro info={info} />
      <Ratings heading={info.name} id={info.record._id} back={info.record.slug} />
      <ReadingLinks brand={info.label} />
    </>
  );
}
