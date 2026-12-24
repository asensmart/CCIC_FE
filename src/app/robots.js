import { origin } from "./lib/seo.mjs";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cgi-bin/", "/api/"] },
    sitemap: origin + "/sitemap.xml",
  };
}
