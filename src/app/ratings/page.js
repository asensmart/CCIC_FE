import Ratings from "../components/shared/rating/Ratings";
import { metadataFor, PageSeo } from "../lib/Seo";

export const revalidate = 300;
export const metadata = metadataFor("/ratings", "Chennai repair reviews | AM Service Solution",
  "Read customer ratings and comments about TV and appliance service in Chennai, or return to the service page to share your experience.");

export default function Page() {
  return (
    <>
      <PageSeo path="/ratings" type="CollectionPage" name={metadata.title} />
      <Ratings />
    </>
  );
}
