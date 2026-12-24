import test from "node:test";
import assert from "node:assert/strict";
import { origin, business, sitemapEntries, routePath, blogPath, isoDate, jsonLd } from "../src/app/lib/seo.mjs";
import { articleBody } from "../src/app/lib/article.mjs";
import { whatsapp } from "../src/app/lib/phone.mjs";

test("service URLs normalize slash-prefixed CMS segments", () => {
  assert.equal(routePath("/lg", "/tv", "/red-hills"), "/lg/tv/red-hills");
  assert.equal(routePath("lg", "TV repair"), "/lg/TV%20repair");
});

test("sitemap excludes other hosts and duplicates, keeps real edit dates and article IDs", () => {
  const blog = { blogTitle: "TV tips & care", _id: "123", updatedAt: "2025-06-06" };
  assert.equal(blogPath(blog), "/blog/TV-tips-care?blog_id=123");
  const map = sitemapEntries([
    { url: origin + "/lg/" }, { url: origin + "/lg//tv?a=1", lastModified: "2020-01-01" },
    { url: "https://example.com/other" }, { url: origin + "/api/blogs" }, {},
  ], [{ slug: "/lg" }], [blog, blog]);
  assert.equal(map.filter(row => row.url === origin + "/lg").length, 1);
  assert.ok(map.every(row => row.url.startsWith(origin + "/") && !row.url.includes("/api/")));
  assert.ok(map.some(row => row.url === origin + "/lg/ratings"));
  assert.deepEqual(map.find(row => row.url.endsWith("/lg/tv")), { url: origin + "/lg/tv" });
  assert.deepEqual(map.at(-1), { url: origin + blogPath(blog), lastModified: isoDate(blog.updatedAt) });
  assert.equal(isoDate("not a date"), undefined);
});

test("article HTML keeps subordinate headings without competing with the page H1", () => {
  assert.equal(articleBody('<H1 class="a">Title</H1><h3>More</h3>'), '<h2>Title</h2><h3>More</h3>');
});

test("structured data escapes script boundaries without changing its values", () => {
  const value = { name: "Chennai </script> repair" };
  assert.ok(!jsonLd(value).includes("<"));
  assert.deepEqual(JSON.parse(jsonLd(value)), value);
});

test("local business contact uses the international WhatsApp format", () => {
  assert.equal(whatsapp("7550052019"), whatsapp(business.telephone));
  assert.equal(whatsapp("+91 75500 52019"), "https://wa.me/917550052019");
});

test("blog URLs use one stable slug for titles with punctuation", () => {
  assert.equal(blogPath({ blogTitle: "TV: Screen, Power & Sound!", _id: "42" }),
    "/blog/TV-Screen-Power-Sound?blog_id=42");
});

test("CMS cleanup preserves emphasis and links without document editor styles", () => {
  const html = '<p><span style="font-weight: 700;">Repair</span> <a href="/lg">LG</a></p>';
  assert.equal(articleBody(html), '<p><strong>Repair</strong> <a href="/lg">LG</a></p>');
});
