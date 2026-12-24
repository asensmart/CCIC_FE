import { metadataFor, PageSeo } from "../lib/Seo";
import { getBrands } from "@/app/lib/server";
import AboutContent from "../components/about";
import MainNavbar from "../components/shared/Nav/Navbar";

export const metadata = metadataFor("/aboutus", "About AM Service Solution | Chennai appliance repairs",
  "Learn about AM Service Solution, the appliances we repair and how to arrange a doorstep service visit in Chennai.");

const AboutUs = async () => {
  const brandData = await getBrands();

  return (
    <>
      <MainNavbar brandData={brandData} isMainHome={true} />
      <PageSeo path="/aboutus" type="AboutPage" name={metadata.title} />
      <AboutContent name={"www.customercareinchennai.com"} isHome={true} />
    </>
  );
};

export default AboutUs;
