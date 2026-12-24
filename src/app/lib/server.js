import { cache } from "react";
import { notFound } from "next/navigation";
import { navigationBrands, readApi } from "./api.mjs";

// Reuse identical lookups across metadata, layouts and pages during one render.
const lookup = cache((key, json) => readApi(key, JSON.parse(json),
  key === "blogs" ? { next: { revalidate: 300 } } : {}));

export async function required(key, params) {
  const result = await lookup(key, JSON.stringify(params));
  if (result == null) notFound();
  return key === "serviceArea" ? result[0] : result;
}

export async function optionalList(key, params = {}) {
  try {
    const rows = await lookup(key, JSON.stringify(params));
    if (Array.isArray(rows)) return rows.filter(row => row && typeof row === "object");
  } catch {
    console.warn("Could not load " + key);
  }
  return [];
}

export async function getBrands(includeCards = false) {
  return navigationBrands(await optionalList("brands"), includeCards);
}
