import { readApi } from "./lib/api.mjs";
import { sitemapEntries } from "./lib/seo.mjs";

export const revalidate = 3600;

export default async function sitemap() {
  // Fail regeneration on an outage so Next retains the last complete sitemap.
  const [areas, brands, blogs] = await Promise.all([
    readApi("sitemap"), readApi("brands"), readApi("blogs"),
  ]);
  if (!areas?.length || !brands?.length || !Array.isArray(blogs)) {
    throw new Error("Incomplete sitemap data");
  }
  return sitemapEntries(areas, brands, blogs);
}
