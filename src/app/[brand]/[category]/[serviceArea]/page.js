import { ServiceAreaPage } from "@/app/components/brand/category/serviceArea/serviceArea";
import { ServicePage, serviceMetadata } from "@/app/lib/ServicePage";

export const generateMetadata = serviceMetadata;

export default async function Page({ params }) {
  return <ServicePage params={await params} View={ServiceAreaPage} />;
}
