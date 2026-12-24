import { Brand } from "../components/brand/brand";
import { ServicePage, serviceMetadata } from "@/app/lib/ServicePage";

export const generateMetadata = serviceMetadata;

export default async function Page({ params }) {
  return <ServicePage params={await params} View={Brand} />;
}
