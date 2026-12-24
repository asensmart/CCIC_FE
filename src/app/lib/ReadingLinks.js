import Link from "next/link";
import { optionalList } from "./server";
import { relatedArticles } from "./answers.mjs";

export default async function ReadingLinks({ brand, locality, currentId }) {
  const articles = relatedArticles(await optionalList("blogs"), { brand, locality, currentId });
  return (
    <aside aria-label="Repair guidance" className="bg-white px-5 py-6 text-gray-900">
      <h2 className="text-xl font-semibold">Before you book a repair</h2>
      <ul className="mt-3 space-y-2 text-blue-800 underline">
        <li><Link href="/repair-guide">Compare repair estimates and replacement costs</Link></li>
        <li><Link lang="ta" href="/ta/repair-guide">டிவி பழுதுபார்ப்பு செலவு மற்றும் சேவை வழிகாட்டி</Link></li>
        {articles.map(article => (
          <li key={article.href}><Link prefetch={false} href={article.href}>{article.name}</Link></li>
        ))}
      </ul>
    </aside>
  );
}
