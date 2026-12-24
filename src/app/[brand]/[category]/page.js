import { Category } from "@/app/components/brand/category/category";
import { ServicePage, serviceMetadata } from "@/app/lib/ServicePage";

export const generateMetadata = serviceMetadata;

export default async function Page({ params }) {
  return <ServicePage params={await params} View={Category} />;
}
