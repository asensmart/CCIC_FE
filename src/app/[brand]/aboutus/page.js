import ReadingLinks from "@/app/lib/ReadingLinks";
import AboutContent from "@/app/components/about";
import { brandSection, SectionIntro } from "@/app/lib/BrandSection";

export async function generateMetadata({ params }) {
  return (await brandSection(params, "aboutus")).metadata;
}

export default async function Page({ params }) {
  const info = await brandSection(params, "aboutus");
  return (
    <>
      <SectionIntro info={info} />
      <AboutContent heading={info.name} name={info.label} isHome={false} />
      <ReadingLinks brand={info.label} />
    </>
  );
}
