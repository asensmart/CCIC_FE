import Link from "next/link";
import { guidePaths, question } from "./answers.mjs";
import { guides, contact } from "./guides.mjs";
import { metadataFor, PageSeo } from "./Seo";

export function guideMetadata(locale) {
  const guide = guides[locale];
  return metadataFor(guidePaths[locale], guide.title, guide.summary, undefined, "website", locale);
}

export default function RepairGuide({ locale }) {
  const guide = guides[locale];
  const tamil = locale === "ta-IN";
  return (
    <article lang={locale} className="bg-white text-slate-900">
      <PageSeo path={guidePaths[locale]} name={guide.title} locale={locale}
        faqs={guide.questions.map(([name, text]) => question(name, text))} />
      <div className="mx-auto max-w-3xl px-5 py-8 space-y-6 leading-relaxed">
        <nav className="flex justify-between text-blue-800 underline">
          <Link href="/">{tamil ? "முகப்பு" : "Home"}</Link>
          <Link lang={tamil ? "en" : "ta"} href={guidePaths[tamil ? "en-IN" : "ta-IN"]}>
            {tamil ? "Read in English" : "தமிழில் படிக்கவும்"}
          </Link>
        </nav>
        <h1 className="text-3xl leading-snug font-bold">{guide.title}</h1>
        <p className="text-lg">{guide.summary}</p>
        <table className="w-full text-left">
          <caption className="text-left text-xl font-semibold mb-3">{guide.price}</caption>
          <thead className="bg-slate-100"><tr>
            {guide.columns.map(label => <th key={label} scope="col" className="p-3">{label}</th>)}
          </tr></thead>
          <tbody>{guide.rows.map(([label, detail]) => (
            <tr key={label} className="border-b align-top">
              <th scope="row" className="p-3 font-medium">{label}</th><td className="p-3">{detail}</td>
            </tr>
          ))}</tbody>
        </table>
        <h2 className="text-2xl font-bold">{guide.decision}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {guide.choices.map(([label, text]) => (
            <section key={label} className="bg-blue-50 p-4 rounded">
              <h3 className="font-semibold mb-2">{label}</h3><p>{text}</p>
            </section>
          ))}
        </div>
        {guide.questions.map(([name, text]) => (
          <section key={name}><h2 className="text-xl font-semibold mb-2">{name}</h2><p>{text}</p></section>
        ))}
        <h2 className="text-xl font-bold">{guide.contact}</h2>
        <p>{guide.prompt}</p>
        <address className="break-words not-italic flex flex-wrap gap-4 text-blue-800 underline">
          <a href={"tel:" + contact.phone}>{contact.phone}</a>
          <a href={"mailto:" + contact.email}>{contact.email}</a>
        </address>
        <div className="flex flex-wrap gap-5 text-blue-800 underline">
          <Link href="/contactus">{guide.action}</Link><Link href="/blog">{guide.browse}</Link>
        </div>
      </div>
    </article>
  );
}
