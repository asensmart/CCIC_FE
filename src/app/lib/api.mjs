const endpoints = {
  brands: () => ["brands"],
  brand: ({ brandName }) => ["brand", { slug: "/" + brandName }],
  brandArea: ({ brandName }) => ["areaNamesByBrandName", { brandName }],
  category: ({ brand, category }) => ["category", { slug: "/" + brand + "/" + category }],
  "category/areas": ({ brand, category }) => ["areaNamesByCategoryName", { categoryName: category, brandName: brand }],
  "category/brand": ({ brandName }) => ["categoriesByBrand", { brandName }],
  serviceArea: ({ brand, category, serviceArea }) => ["areaName", {
    brandName: brand, categoryName: category, slug: "/" + serviceArea,
  }],
  blogs: () => ["getAllBlogs"],
  "blogs/getBlog": ({ id }) => ["getBlog/" + encodeURIComponent(id)],
  sitemap: () => ["sitemapData"],
  ratings: ({ id }) => [id ? "ratings/" + encodeURIComponent(id) : "ratings"],
};

async function requestBody(key, params, options) {
  const [path, query] = endpoints[key](params);
  const url = new URL(process.env.NEXT_PUBLIC_API_URL + "/get/" + path);
  if (query) url.search = new URLSearchParams(query);
  const response = await fetch(url, { signal: AbortSignal.timeout(10000), ...options });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Upstream request failed: " + response.status);
  const body = await response.json();
  if (key === "sitemap" && Array.isArray(body)) return { data: body };
  if (!body || !Object.hasOwn(body, "data")) throw new Error("Invalid upstream response");
  const { data } = body;
  if (data == null) return null;
  if (["brand", "category", "blogs/getBlog", "serviceArea"].includes(key)) {
    if (Array.isArray(data) && data.length === 0) return null;
    const record = key === "serviceArea" ? data[0] : data;
    if (!record?._id) throw new Error("Invalid upstream record");
  } else if (!Array.isArray(data)) {
    throw new Error("Invalid upstream list");
  }
  return body;
}

export async function readApi(key, params = {}, options = {}) {
  const body = await requestBody(key, params, options);
  return body?.data ?? null;
}

export function route(key, fields = [], wrap = false) {
  return async function handler(request) {
    let params = {};
    if (fields.length) {
      try {
        params = request.method === "GET"
          ? Object.fromEntries(new URL(request.url).searchParams)
          : await request.json();
        if (!fields.every(field => typeof params?.[field] === "string" && params[field].trim())) {
          throw new Error();
        }
      } catch {
        return Response.json({ error: "Invalid parameters" }, { status: 400 });
      }
    }
    try {
      const body = await requestBody(key, params);
      if (!body) return Response.json({ error: "Not found" }, { status: 404 });
      return Response.json({ data: wrap ? body : body.data });
    } catch (error) {
      return Response.json({ error: "Service unavailable" }, {
        status: error.name === "TimeoutError" ? 504 : 502,
      });
    }
  };
}

export function navigationBrands(rows, includeCards = false) {
  if (!Array.isArray(rows)) return [];
  return rows.filter(row => typeof row?.slug === "string" && typeof row.brandName === "string")
    .map(({ _id, slug, brandName, sideThumbnail, brandLogo, metaTitle, contactNumber, overallRating }) => ({
      _id, slug, brandName,
      ...(includeCards && { sideThumbnail, brandLogo, metaTitle, contactNumber, overallRating }),
    }));
}
