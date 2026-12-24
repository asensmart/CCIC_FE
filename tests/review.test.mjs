import test from "node:test";
import assert from "node:assert/strict";
import { aggregateRating, cleanRatings, summarize, validateReview } from "../src/app/lib/ratings.mjs";
import { navigationBrands, readApi, route } from "../src/app/lib/api.mjs";

process.env.NEXT_PUBLIC_API_URL = "https://example.test/api";

test("reviews require an integer from one to five and a nonblank comment", () => {
  for (const value of [0, -1, 6, 3.5, "5", undefined, NaN]) {
    assert.match(validateReview(value, "OK"), /star/);
  }
  assert.match(validateReview(3, "  "), /comment/);
  for (const value of [1, 2, 3, 4, 5]) assert.equal(validateReview(value, " OK "), "");
});

test("home SEO counts all valid scores, independently of the three-review preview", () => {
  const rows = cleanRatings([null, {}, { rating: 0 }, { rating: 5, createdAt: "invalid" },
    { rating: 4 }, { rating: 3 }, { rating: 2 }]);
  assert.equal(rows[0].createdAt, null);
  assert.deepEqual(summarize(rows), {
    "@type": "AggregateRating", bestRating: 5, ratingCount: 4, ratingValue: 3.5,
  });
});

test("omit unsupported aggregate values and empty ratings", () => {
  assert.equal(summarize(cleanRatings({})), undefined);
  for (const pair of [[5, 0], [0, 3], [4, 2.5], [6, 10], [undefined, 4]]) {
    assert.equal(aggregateRating(...pair), undefined);
  }
  assert.equal(aggregateRating("4.75", "12").ratingCount, 12);
});

test("navigation and cards exclude large detail content", () => {
  const brand = { _id: "1", slug: "/lg", brandName: "LG", brandLogo: "logo",
    description: "x".repeat(100000), moreInfo: "y".repeat(100000) };
  const menu = navigationBrands([null, {}, brand]);
  assert.deepEqual(menu, [{ _id: "1", slug: "/lg", brandName: "LG" }]);
  assert.equal(navigationBrands([brand], true)[0].brandLogo, "logo");
  assert.ok(JSON.stringify(navigationBrands([brand], true)).length < 200);
  assert.deepEqual(navigationBrands(null), []);
});

test("bad input returns 400 without calling the upstream", async t => {
  const request = t.mock.method(globalThis, "fetch", () => assert.fail());
  const handler = route("brand", ["brandName"]);
  for (const body of ["{", "{}", "null", '{"brandName":" "}']) {
    const response = await handler(new Request("https://example.test", { method: "POST", body }));
    assert.equal(response.status, 400);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("missing records, malformed bodies, outages and timeouts have distinct responses", async t => {
  const request = t.mock.method(globalThis, "fetch");
  for (const [fn, status] of [
    [() => new Response(null, { status: 404 }), 404],
    [() => new Response(null, { status: 500 }), 502],
    [() => Response.json({}), 502],
    [() => Response.json({ data: {} }), 502],
    [() => new Response("malformed"), 502],
    [() => { throw new TypeError("offline"); }, 502],
    [() => { throw new DOMException("timeout", "TimeoutError"); }, 504],
  ]) {
    request.mock.mockImplementation(fn);
    assert.equal((await route("brands")()).status, status);
  }
});

test("query values are encoded and category navigation keeps its nested response", async t => {
  t.mock.method(globalThis, "fetch", async url => {
    assert.equal(url.searchParams.get("brandName"), "A & B");
    return Response.json({ data: [{ slug: "/tv" }] });
  });
  const response = await route("category/brand", ["brandName"], true)(
    new Request("https://example.test?brandName=A+%26+B"));
  assert.deepEqual(await response.json(), { data: { data: [{ slug: "/tv" }] } });
});

test("sitemap accepts the upstream's raw list", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json([{ url: "/" }]));
  assert.deepEqual(await readApi("sitemap"), [{ url: "/" }]);
});

test("empty brand results are missing, malformed records are upstream failures", async t => {
  const request = t.mock.method(globalThis, "fetch");
  const handler = route("brand", ["brandName"]);
  for (const [data, status] of [[[], 404], [null, 404], [{}, 502], [{ _id: "1" }, 200]]) {
    request.mock.mockImplementation(async () => Response.json({ data }));
    const response = await handler(new Request("https://example.test?brandName=lg"));
    assert.equal(response.status, status);
  }
});
