import { blogPath, business, brandLabel } from "./seo.mjs";

export const guidePaths = { "en-IN": "/repair-guide", "ta-IN": "/ta/repair-guide" };

export function areaName(slug, title = "") {
  if (!slug) return "";
  const words = slug.split("-in-").at(-1);
  if (words && words !== slug) {
    const published = title.split(/\bin\s+/i).at(-1).trim();
    if (published.toLowerCase().replace(/[^a-z0-9]+/g, "-") === words) return published;
    return words.split("-").map(word => /^(omr|ecr|kk|it|tn)$/i.test(word)
      ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  }
  return title.match(/\bin\s+([^|,–]+)$/i)?.[1].trim() || "";
}

export function question(name, text) {
  return { name, acceptedAnswer: { text } };
}

export function serviceAnswers(brand, category, area, title) {
  const label = brandLabel(brand);
  const product = category ? label + " " + category.toUpperCase() : label;
  const place = areaName(area, title);
  if (place) {
    return [
      question("Who can I contact for " + product + " repair in " + place + "?",
        "Call " + business.name + " on " + business.telephone + " or use the enquiry form. Give your street or landmark in " + place + " and PIN code so the team can confirm coverage and a visit time."),
      question("What should I check before booking a visit in " + place + "?",
        "Ask about the visit fee for your address, what the inspection includes and whether the fee applies if you decide against a repair."),
    ];
  }
  if (category) {
    return [
      question("How can I request an estimate for a " + product + " repair in Chennai?",
        "Share the model number, screen size, locality and symptoms with " + business.name + " on " + business.telephone + ". Ask for separate costs for inspection, labour and any replacement parts."),
      question("What details help describe a " + product + " picture problem?",
        "Mention whether you can hear sound, whether the TV menu appears and whether the problem affects one input or every source. A symptom alone does not identify a faulty part."),
    ];
  }
  return [
    question("How do I contact " + business.name + " about " + label + " repair in Chennai?",
      "Call " + business.telephone + " or use the form on this page. Include the model number, symptom and locality to check availability."),
    question("What should I ask before approving a " + label + " repair?",
      "Ask for an itemised estimate, the expected completion date and any written terms for parts and labour. If you have an existing manufacturer warranty, check its terms first."),
  ];
}

// Link only to published articles. Prefer a matching brand or locality over
// generic guides, and avoid sending a visitor back to the article being read.
export function relatedArticles(rows, { brand, locality, currentId } = {}) {
  const terms = [brand, locality].filter(Boolean).map(value => value.trim().toLowerCase());
  const seen = new Set();
  return rows.flatMap(row => {
    const name = typeof row?.blogTitle === "string" ? row.blogTitle.trim() : "";
    if (!name || !row._id || row._id === currentId || seen.has(row._id)) return [];
    seen.add(row._id);
    const words = " " + name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ") + " ";
    const score = terms.filter(term => words.includes(" " + term + " ")).length;
    if (!score && !currentId && !/common tv problems|choose the best tv repair/i.test(name)) return [];
    return [{ name, href: blogPath(row), score }];
  }).sort((a, b) => b.score - a.score).slice(0, 2);
}
