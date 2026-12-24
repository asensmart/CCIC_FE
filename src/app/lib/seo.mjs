export const origin = process.env.NODE_ENV === "development"
  ? "http://localhost:" + (process.env.PORT || 5001)
  : new URL(process.env.NEXT_PUBLIC_HYPER_TXT || "https://www.customercareinchennai.com").origin;

export const business = {
  "@id": origin + "/#business",
  "@type": "LocalBusiness",
  name: "AM Service Solution",
  url: origin + "/",
  telephone: "+917550052019",
  email: "customercareinchennai@gmail.com",
  sameAs: [
    "https://www.instagram.com/amservicesolution/",
    "https://www.facebook.com/profile.php?id=61582671137751",
    "https://x.com/ServicecenterC",
    "https://www.youtube.com/@tvservicecenterinchennai8309",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 142, Govindan St, Shanthi Nagar, Arundati Nagar, Jamalia",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600012",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Chennai" },
};

export const website = {
  "@type": "WebSite", "@id": origin + "/#website", url: origin + "/",
  name: business.name, inLanguage: ["en-IN", "ta-IN"], publisher: { "@id": business["@id"] },
};

export function routePath(...segments) {
  return "/" + segments.filter(Boolean).map(part =>
    encodeURIComponent(part.replace(/^\/+|\/+$/g, ""))
  ).join("/");
}

export function blogSlug(blog) {
  return blog.blogTitle.trim().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || blog._id;
}

export function blogPath(blog) {
  return routePath("blog", blogSlug(blog)) + "?" + new URLSearchParams({ blog_id: blog._id });
}

export function isoDate(value) {
  return value && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : undefined;
}

export function jsonLd(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

export function brandLabel(value) {
  const name = value.trim();
  return name.length <= 3 ? name.toUpperCase() : name[0].toUpperCase() + name.slice(1);
}

export function sitemapEntries(areas, brands, blogs) {
  const entries = new Map();
  function add(path, date) {
    const url = new URL(path, origin);
    if (url.origin !== origin || url.hash || url.pathname.startsWith("/api/")) return;
    url.pathname = url.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "");
    entries.set(url.href, { url: url.href, ...(date && { lastModified: date }) });
  }
  for (const path of ["/", "/repair-guide", "/ta/repair-guide", "/aboutus", "/contactus", "/blog", "/ratings", "/disclaimer", "/privacypolicy"]) add(path);
  for (const row of areas) {
    if (!row?.url || !URL.canParse(row.url, origin)) continue;
    const url = new URL(row.url, origin);
    if (url.origin !== new URL(process.env.NEXT_PUBLIC_HYPER_TXT || origin).origin && url.origin !== origin) continue;
    if (url.pathname.startsWith("/blog/")) continue;
    // The upstream sitemap timestamps are request times, not modification dates.
    add(url.pathname);
  }
  for (const brand of brands) {
    if (!brand?.slug) continue;
    for (const suffix of ["", "aboutus", "contactus", "ratings"]) add(routePath(brand.slug, suffix));
  }
  for (const blog of blogs) {
    if (blog?._id && blog.blogTitle?.trim()) add(blogPath(blog), isoDate(blog.updatedAt) || isoDate(blog.createdAt));
  }
  return [...entries.values()];
}
