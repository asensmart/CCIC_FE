import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

let server;
let base;
before(async () => {
  const listener = createServer().listen(0, "127.0.0.1");
  await once(listener, "listening");
  const port = String(listener.address().port);
  await new Promise(resolve => listener.close(resolve));
  base = "http://127.0.0.1:" + port;
  server = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port,
  ], { stdio: "inherit" });
  for (let i = 0; i < 100 && server.exitCode === null; i++) {
    await delay(150);
    try {
      const response = await fetch(base + "/robots.txt", { signal: AbortSignal.timeout(2000) });
      if (response.ok) return;
    } catch {
      // Wait until Next has bound its port.
    }
  }
  throw new Error("Production server unavailable. Run npm run build first.");
});
after(() => server?.kill());

async function page(path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  assert.equal(response.redirected, false, path);
  const html = await response.text();
  assert.doesNotMatch(html, /data-dgst=|NEXT_HTTP_ERROR_FALLBACK/, path);
  if (path !== "/sitemap.xml") {
    const expected = new URL(path, "https://www.customercareinchennai.com").href;
    assert.equal(html.match(/<h1\b/gi)?.length, 1, path + " primary heading");
    assert.match(html, /<title>[^<]+<\/title>/i, path);
    assert.match(html, /<meta name="description" content="[^"]+"/i, path);
    assert.match(html, /<meta name="twitter:card"/i, path);
    assert.match(html, /<meta property="og:image" content="https:\/\//i, path);
    assert.equal(new URL(html.match(/<meta property="og:url" content="([^"]+)"/i)[1]).href, expected);
    assert.doesNotMatch(html, /href="\/[^"]*\/\//, path);
    const graph = schemas(html);
    assert.ok(graph.find(node => node["@type"] === "LocalBusiness")?.address?.addressLocality === "Chennai");
    assert.ok(graph.some(node => node["@type"] === "WebSite"));
    assert.ok(graph.some(node => node["@id"] === expected + "#page"), path);
    if (path !== "/") {
      const crumbs = graph.find(node => node["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs.at(-1).item, expected);
      assert.ok(crumbs.every((crumb, i) => crumb.position === i + 1));
    }
    const locale = path === "/ta/repair-guide" ? "ta-IN" : "en-IN";
    const bot = html.match(/<meta name="googlebot" content="([^"]+)"/i)?.[1];
    assert.match(bot || "", /max-snippet:-1/, path);
    assert.doesNotMatch(html, /<meta name="(?:googlebot|robots)"[^>]*(?:noindex|nosnippet)/i, path);
    assert.equal(graph.find(node => node["@id"] === expected + "#page").inLanguage, locale);
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<[^>]*>/g, "").replaceAll("&amp;", "&").replaceAll("&#x27;", "'")
      .replaceAll("&quot;", '"').replace(/\s+/g, " ");
    const faq = graph.find(node => node["@type"] === "FAQPage");
    if (graph.some(node => node["@type"] === "Service")) {
      assert.ok(faq?.mainEntity.length >= 2, path);
      assert.match(html, /href="\/repair-guide"/);
      assert.match(html, /href="\/ta\/repair-guide"/);
    }
    for (const question of faq?.mainEntity || []) {
      assert.ok(body.includes(question.name.replace(/\s+/g, " ")), path + " visible question");
      assert.ok(body.includes(question.acceptedAnswer.text.replace(/\s+/g, " ")), path + " visible answer");
    }
    const links = html.match(/<link\b[^>]*>/gi) ?? [];
    for (const rel of ["canonical", "alternate"]) {
      const tags = links.filter(tag => tag.includes(`rel="${rel}"`) &&
        (rel === "canonical" || tag.toLowerCase().includes('hreflang="' + locale.toLowerCase() + '"')));
      assert.equal(tags.length, 1, path + " " + rel);
      const actual = tags[0].match(/href="([^"]+)"/)?.[1];
      assert.equal(actual, expected, path + " " + rel);
    }
  }
  console.log(path, Buffer.byteLength(html), "bytes");
  return html;
}

function schemas(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(match => JSON.parse(match[1])["@graph"]);
}

test("home shows ratings and the same FAQs as structured data", async () => {
  const html = await page("/");
  assert.match(html, /[0-9]+(?:<!-- -->)? Ratings/);
  const graph = schemas(html);
  assert.ok(!graph.some(node => node.aggregateRating || node["@type"] === "Product"));
  assert.ok(graph.find(node => node["@type"] === "FAQPage").mainEntity.length > 0);
});

test("blog listing and contact stay under 200 KB and articles use BlogPosting", async () => {
  const blog = await page("/blog");
  const contact = await page("/contactus");
  for (const html of [blog, contact]) assert.ok(Buffer.byteLength(html) < 200000);
  const link = blog.match(/href="(\/blog\/[^"]*blog_id=[^"]*)"/);
  const article = await page(link[1]);
  const post = schemas(article).find(node => node["@type"] === "BlogPosting");
  assert.ok(post.headline && post.image && post.author && post.datePublished);
  const alias = await fetch(base + link[1].replace(/\/blog\/[^?]+/, "/blog/old-name"), {
    redirect: "manual", headers: { "user-agent": "Googlebot" },
  });
  assert.equal(alias.status, 308);
  assert.equal(new URL(alias.headers.get("location"), base).pathname, link[1].split("?")[0]);
});

test("service pages describe the provider, locality and internal links", async () => {
  const paths = ["/lg", "/lg/tv", "/lg/tv/lg-tv-service-center-in-red-hills"];
  for (const path of paths) {
    const html = await page(path);
    const service = schemas(html).find(node => node["@type"] === "Service");
    assert.ok(service.provider["@id"].endsWith("#business"));
    assert.equal(service.areaServed.name, path === paths[2] ? "Red Hills" : "Chennai");
    if (path === "/lg/tv") assert.ok(html.includes('href="' + paths[2] + '"'));
  }
});

test("static pages and brand sections have individual metadata", async () => {
  const titles = new Set();
  for (const path of ["/ratings", "/lg/ratings", "/lg/aboutus", "/lg/contactus", "/aboutus", "/privacypolicy", "/disclaimer"]) {
    const html = await page(path);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title), path);
    titles.add(title);
    if (path.endsWith("aboutus")) assert.ok(schemas(html).some(n => n["@type"] === "AboutPage"));
    if (path.endsWith("contactus")) assert.ok(schemas(html).some(n => n["@type"] === "ContactPage"));
  }
});

test("robots and sitemap cover articles, brand sections and local services", async () => {
  const robots = await (await fetch(base + "/robots.txt")).text();
  assert.match(robots, /Sitemap: https:\/\/www.customercareinchennai.com\/sitemap.xml/);
  const xml = await page("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
  console.log(urls.length, "sitemap URLs");
  assert.ok(urls.every(url => url.origin === "https://www.customercareinchennai.com" && !url.pathname.includes("//")));
  assert.equal(new Set(urls.map(url => url.href)).size, urls.length);
  for (const path of ["/", "/repair-guide", "/ta/repair-guide", "/aboutus", "/contactus", "/ratings", "/lg", "/lg/tv", "/lg/contactus", "/lg/tv/lg-tv-service-center-in-red-hills"]) {
    assert.ok(urls.some(url => url.pathname === path), path);
  }
  const articles = urls.filter(url => url.pathname.startsWith("/blog/"));
  assert.ok(articles.length && articles.every(url => url.searchParams.has("blog_id")));
});

test("invalid routes return not found and invalid API input returns 400", async () => {
  assert.equal((await fetch(base + "/api/brand")).status, 400);
  for (const path of ["/blog/no-id", "/missingbrand"]) {
    const response = await fetch(base + path, { headers: { "user-agent": "Googlebot" } });
    assert.equal(response.status, 404, path);
  }
});

test("brand, category, article and locality metadata across the sitemap", {timeout: 240000}, async () => {
  const xml = await page("/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]));
  const paths = urls.map(url => url.pathname + url.search);
  const sample = paths.filter(path => !["/", "/repair-guide", "/ta/repair-guide", "/aboutus", "/contactus", "/blog", "/disclaimer", "/privacypolicy", "/ratings"].includes(path)
    && !/\/(ratings|aboutus|contactus)$/.test(path) && path.split("/").length <= 3);
  const areas = new Map();
  for (const path of paths.filter(path => path.split("/").length === 4)) {
    areas.set(path.split("/")[1], path);
  }
  const titles = new Map();
  const issues = [];
  for (const path of [...sample, ...areas.values()]) {
    try {
      const html = await page(path);
      const title = html.match(/<title>(.*?)<\/title>/s)[1];
      if (titles.has(title)) issues.push([path, "same title as " + titles.get(title)]);
      titles.set(title, path);
    } catch(error) {
      issues.push([path,error.message.slice(0,150)]);
    }
  }
  console.log("Inventory issues", issues);
  assert.equal(issues.length,0);
});

if (process.env.SEO_FULL === "1") {
  test("all sitemap URLs render without redirects, duplicate metadata or broken canonicals", { timeout: 1200000 }, async () => {
    const xml = await page("/sitemap.xml");
    const titles = new Map();
    const descriptions = new Map();
    const issues = [];
    let count = 0;
    for (const [, loc] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
      const url = new URL(loc);
      const path = url.pathname + url.search;
      try {
        const html = await page(path);
        for (const [map, value, key] of [
          [titles, html.match(/<title>(.*?)<\/title>/s)[1], "title"],
          [descriptions, html.match(/<meta name="description" content="([^"]+)"/i)[1], "description"],
        ]) {
          const normalized = value.toLowerCase().trim().replace(/\s+/g, " ");
          if (map.has(normalized)) issues.push([path, "duplicate " + key, map.get(normalized)]);
          map.set(normalized, path);
        }
      } catch (error) {
        issues.push([path, error.message.slice(0, 100)]);
      }
      if (++count % 50 === 0) console.log("Checked", count, "issues", issues.length);
      await delay(100);
    }
    console.log("Distinct titles and descriptions", titles.size, descriptions.size);
    console.log("Coverage issues", JSON.stringify(issues));
    assert.equal(issues.length, 0);
  });
}

test("repair guides link to one another and provide both languages without invented prices", async () => {
  for (const path of ["/repair-guide", "/ta/repair-guide"]) {
    const html = await page(path);
    assert.match(html, /hreflang="en-IN" href="https:\/\/www.customercareinchennai.com\/repair-guide"/i);
    assert.match(html, /hreflang="ta-IN" href="https:\/\/www.customercareinchennai.com\/ta\/repair-guide"/i);
    assert.match(html, /href="tel:\+917550052019"/);
    assert.match(html, /<table\b/);
    assert.doesNotMatch(html, /₹\s*\d|INR\s*\d/);
    assert.ok(schemas(html).some(node => node["@type"] === "FAQPage"));
  }
});
