import { areaName, serviceAnswers } from "./answers.mjs";
import ReadingLinks from "./ReadingLinks";
import { cache } from "react";
import { required, optionalList } from "./server";
import { brandLabel, business, routePath } from "./seo.mjs";
import { metadataFor, PageSeo } from "./Seo";

const details = cache(async (brand, category, serviceArea) => {
  const [record, entry] = await Promise.all([
    required("brand", { brandName: brand }),
    serviceArea ? required("serviceArea", { brand, category, serviceArea })
      : category ? required("category", { brand, category }) : null,
  ]);
  const item = entry || record;
  const label = brandLabel(record.brandName || brand);
  const categoryName = category?.replaceAll("-", " ").toUpperCase();
  const fallback = [label, categoryName, "repair in", serviceArea?.replaceAll("-", " ") || "Chennai"].filter(Boolean).join(" ");
  const name = item.title?.trim() || item.metaTitle?.trim() || fallback;
  const title = item.metaTitle?.trim() || name;
  const fallbackDescription = name + ". Contact AM Service Solution on " + business.telephone +
    " to check visit availability, diagnosis charges and repair options for your model.";
  const description = item.metaDescription?.trim() || fallbackDescription;
  const path = routePath(brand, category, serviceArea);
  const parents = [];
  if (category) parents.push([routePath(brand), label]);
  if (serviceArea) parents.push([routePath(brand, category), categoryName + " repair"]);
  const locality = areaName(serviceArea, name);
  return { record, item, name, title, description, path, parents, locality, label };
});

export async function serviceMetadata({ params }) {
  const { brand, category, serviceArea } = await params;
  const { path, title, description, item } = await details(brand, category, serviceArea);
  return metadataFor(path, title, description, item.titleBackgroundImage || item.sideThumbnail);
}

export async function ServicePage({ params, View }) {
  const { brand, category, serviceArea } = params;
  const [info, areas] = await Promise.all([
    details(brand, category, serviceArea),
    category ? optionalList("category/areas", { brand, category })
      : optionalList("brandArea", { brandName: brand }),
  ]);
  const { record, item, name, description, path, parents, locality, label } = info;
  const faqs = serviceAnswers(record.brandName || brand, category, serviceArea, name);
  const intro = locality
    ? "For " + label + " " + category.toUpperCase() + " service in " + locality +
      ", include the model number and a short description of the fault in the form below."
    : "Use this form to ask AM Service Solution about " + label +
      (category ? " " + category.toUpperCase() : "") + " repairs in Chennai. Include your locality and the model number.";
  const content = { ...item, title: name, faqs, intro };
  const data = {
    getBrand: category ? record : content,
    getCategory: category && !serviceArea ? content : undefined,
    getServices: serviceArea ? content : undefined,
    getAreasByCategory: areas,
    getAreasByBrand: areas,
  };
  const entity = {
    "@type": "Service", name, description,
    serviceType: category ? category.toUpperCase() + " repair" : "Appliance repair",
    provider: { "@id": business["@id"] },
    areaServed: locality ? { "@type": "Place", name: locality, containedInPlace: business.areaServed }
      : business.areaServed,
  };
  return (
    <>
      <PageSeo path={path} name={name} parents={parents} entity={entity} faqs={faqs} />
      <View data={data} paramData={params} />
      <ReadingLinks brand={record.brandName} locality={locality} />
    </>
  );
}
