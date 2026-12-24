import ReadingLinks from "@/app/lib/ReadingLinks";
import ContactUsPage from "@/app/components/contact";
import { brandSection, SectionIntro } from "@/app/lib/BrandSection";

export async function generateMetadata({ params }) {
  return (await brandSection(params, "contactus")).metadata;
}

export default async function Page({ params }) {
  const info = await brandSection(params, "contactus");
  return (
    <>
      <SectionIntro info={info} />
      <ContactUsPage heading={info.name} />
      <ReadingLinks brand={info.label} />
    </>
  );
}
