import { guidePaths } from "./answers.mjs";
import Link from "next/link";
import logo from "@/assets/images/logo.png";
import { business, website, origin, jsonLd } from "./seo.mjs";

const logoUrl = origin + logo.src;

export function metadataFor(path, title, description, image, type = "website", locale = "en-IN") {
  const url = origin + path;
  const picture = image?.replace(/^http:\/\/api\.customercareinchennai\.com\//, "https://api.customercareinchennai.com/") || logoUrl;
  const languages = Object.values(guidePaths).includes(path)
    ? Object.fromEntries(Object.entries(guidePaths).map(([key, value]) => [key, origin + value]))
    : { [locale]: url };
  return {
    title, description,
    alternates: { canonical: url, languages },
    openGraph: {
      title, description, url, siteName: business.name, locale: locale.replace("-", "_"), type,
      images: [{ url: picture, alt: image ? title : business.name }],
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: [picture] },
  };
}

export function Schema({ nodes }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: jsonLd({ "@context": "https://schema.org", "@graph": nodes }),
  }} />;
}

export function SiteSchema() {
  return <Schema nodes={[{ ...business, logo: logoUrl, image: logoUrl }, website]} />;
}

export function PageSeo({ path, name, type = "WebPage", parents = [], entity, faqs = [], locale = "en-IN" }) {
  const url = origin + path;
  const crumbs = [["/", locale === "ta-IN" ? "முகப்பு" : "Home"], ...parents, [path, name]];
  const nodes = [{
    "@type": type, "@id": url + "#page", name, url, inLanguage: locale,
    isPartOf: { "@id": website["@id"] },
    about: { "@id": business["@id"] },
    mainEntity: entity && { "@id": url + "#entity" },
    breadcrumb: path !== "/" ? { "@id": url + "#breadcrumbs" } : undefined,
  }];
  if (entity) nodes.push({ ...entity, "@id": url + "#entity", url });
  if (path !== "/") nodes.push({
    "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
    itemListElement: crumbs.map(([href, label], index) => ({
      "@type": "ListItem", position: index + 1, name: label, item: origin + href,
    })),
  });
  const questions = faqs.filter(f => f?.name && f.acceptedAnswer?.text).map(f => ({
    "@type": "Question", name: f.name, acceptedAnswer: { "@type": "Answer", text: f.acceptedAnswer.text },
  }));
  if (questions.length) nodes.push({ "@type": "FAQPage", "@id": url + "#faq", inLanguage: locale, mainEntity: questions });
  return (
    <>
      <Schema nodes={nodes} />
      {parents.length > 0 && (
        <nav aria-label="Breadcrumb" className="bg-white text-sm text-gray-700 px-4 py-3">
          {crumbs.slice(0, -1).map(([href, label]) => (
            <span key={href}><Link className="underline" href={href}>{label}</Link> / </span>
          ))}
          <span aria-current="page">{name}</span>
        </nav>
      )}
    </>
  );
}
