import Link from "next/link";
import { routePath } from "@/app/lib/seo.mjs";

export default function ServiceAreas({ data, paramData }) {
  const links = new Map();
  for (const area of data) {
    if (!area.slug || !area.categorySlug || !area.serviceAreaName) continue;
    const href = routePath(paramData.brand, area.categorySlug, area.slug);
    if (href !== routePath(paramData.brand, paramData.category, paramData.serviceArea)) {
      links.set(href, area.serviceAreaName);
    }
  }
  if (!links.size) return null;
  return (
    <section className="px-6 pb-3">
      <h2 className="text-center font-bold text-2xl mb-4">Service areas in Chennai</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {[...links].map(([href, label]) => (
          <li key={href} className="list-disc ml-4 marker:text-blue-600">
            <Link href={href} prefetch={false} className="hover:underline">{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
