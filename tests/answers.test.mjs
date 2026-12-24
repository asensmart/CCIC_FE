import test from "node:test";
import assert from "node:assert/strict";
import { areaName, relatedArticles, serviceAnswers, guidePaths } from "../src/app/lib/answers.mjs";
import { business, sitemapEntries } from "../src/app/lib/seo.mjs";
import { contact, guides } from "../src/app/lib/guides.mjs";

test("location answers prefer the route's published locality, including abbreviations", () => {
  assert.equal(areaName("lg-tv-service-center-in-omr", "LG TV service in OMR"), "OMR");
  assert.equal(areaName("lg-tv-service-center-in-besant-nagar", "TV repair in Chennai"), "Besant Nagar");
  assert.equal(areaName(undefined, "LG service in Chennai"), "");
  const answers = serviceAnswers("lg", "tv", "lg-tv-service-center-in-red-hills", "LG TV repair in Red Hills");
  assert.match(answers[0].name, /LG TV repair in Red Hills/);
  assert.ok(answers[0].acceptedAnswer.text.includes(business.telephone));
});

test("each level answers a different customer question, with no quoted fee or promised timing", () => {
  const levels = [["lg"], ["lg", "tv"], ["lg", "tv", "lg-tv-service-center-in-omr"]];
  const questions = levels.flatMap(args => serviceAnswers(...args));
  assert.equal(new Set(questions.map(q => q.name)).size, questions.length);
  for (const q of questions) {
    assert.ok(q.acceptedAnswer.text);
    assert.doesNotMatch(q.acceptedAnswer.text, /₹|\bINR\b|guaranteed|same.day|certified|free visit/i);
  }
});

test("related links prefer relevant articles and skip unpublished, duplicate and current items", () => {
  const rows = [null, {}, { _id: "a", blogTitle: "Common TV Problems" },
    { _id: "b", blogTitle: "Samsung TV problems in Red Hills" },
    { _id: "c", blogTitle: "Samsung TV repair" }, { _id: "c", blogTitle: "Samsung TV repair" }];
  const matches = relatedArticles(rows, { brand: "Samsung", locality: "Red Hills" });
  assert.deepEqual(matches.map(row => row.score), [2, 1]);
  assert.ok(matches[0].href.endsWith("?blog_id=b"));
  assert.ok(relatedArticles(rows, { currentId: "b" }).every(row => !row.href.endsWith("?blog_id=b")));
  assert.equal(relatedArticles(rows, { brand: "Mi" }).length, 1);
  assert.deepEqual(relatedArticles([]), []);
});

test("guide translations use the same verified contact and are both discoverable", () => {
  assert.equal(contact.phone, business.telephone);
  assert.equal(contact.email, business.email);
  const entries = sitemapEntries([], [], []).map(row => new URL(row.url).pathname);
  for (const [locale, path] of Object.entries(guidePaths)) {
    assert.ok(entries.includes(path));
    const guide = guides[locale];
    assert.equal(guide.rows.length, 4);
    assert.equal(guide.questions.length, 4);
    assert.equal(guide.choices.length, 2);
    assert.doesNotMatch(JSON.stringify(guide), /₹|\bINR\b|guaranteed|same.day|certified/i);
  }
  assert.match(guides["ta-IN"].title, /சென்னையில்/);
});
