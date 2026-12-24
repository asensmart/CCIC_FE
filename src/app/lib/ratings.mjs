export function validScore(value) {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

export function validateReview(score, comment) {
  if (!validScore(score)) return "Please select a rating from 1 to 5 stars.";
  if (typeof comment !== "string" || !comment.trim()) return "Please enter a comment.";
  return "";
}

export function cleanRatings(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.filter(row => validScore(row?.rating)).map(row => ({
    _id: row._id,
    rating: row.rating,
    comment: typeof row.comment === "string" ? row.comment : "",
    createdAt: typeof row.createdAt === "string" && Number.isFinite(Date.parse(row.createdAt))
      ? row.createdAt : null,
  }));
}

export function aggregateRating(value, count) {
  const ratingValue = Number(value);
  const ratingCount = Number(count);
  if (!(ratingValue >= 1 && ratingValue <= 5 && Number.isSafeInteger(ratingCount) && ratingCount > 0)) {
    return undefined;
  }
  return {
    "@type": "AggregateRating",
    ratingValue: Number(ratingValue.toFixed(2)),
    bestRating: 5,
    ratingCount,
  };
}

export function summarize(rows) {
  if (!rows.length) return undefined;
  return aggregateRating(rows.reduce((sum, row) => sum + row.rating, 0) / rows.length, rows.length);
}
