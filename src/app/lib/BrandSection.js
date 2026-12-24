import Link from "next/link";
import { required } from "./server";
import { brandLabel, routePath, business } from "./seo.mjs";
import { metadataFor, PageSeo } from "./Seo";

const sections = {
  aboutus: ["AboutPage", "About", "Learn how AM Service Solution handles repair requests and which details to provide when you book."],
  contactus: ["ContactPage", "Book", "Call +91 7550052019 or send the service team your model, symptoms and locality."],
  ratings: ["CollectionPage", "Reviews of", "Read customer feedback on service visits and share your experience."],
};

export async function brandSection(params, section) {
  const { brand } = await params;
  const record = await required("brand", { brandName: brand });
  const label = brandLabel(record.brandName || brand);
  const [type, prefix, text] = sections[section];
  const name = prefix + " " + label + " repairs in Chennai";
  const path = routePath(brand, section);
  const metadata = metadataFor(path, name + " | AM Service Solution", name + ". " + text, record.brandLogo);
  return { metadata, label, path, type, name, record, section };
}

export function SectionIntro({ info }) {
  const { label, path, type, name, record, section } = info;
  const help = {
    aboutus: "For a " + label + " enquiry, have your model number, the symptoms and any previous repair details ready.",
    contactus: "Call " + business.telephone + " or use the form to ask about " + label + " service in your locality. Confirm the visit charge and appointment time.",
    ratings: "This page collects customer comments about " + label + " service. Check the date and the type of fault when comparing customer experiences.",
  };
  return (
    <>
      <PageSeo path={path} name={name} type={type} parents={[[record.slug, label]]} />
      <p className="bg-white text-black px-4 pb-3">
        <Link href={record.slug} className="underline">{record.title || label + " repair services"}</Link>
        {" · "}{help[section]}
      </p>
    </>
  );
}
