import { metadataFor, PageSeo } from "../lib/Seo";
import { getBrands } from "@/app/lib/server";
import React from "react";
import MainNavbar from "../components/shared/Nav/Navbar";
import ContactUsPage from "../components/contact";

export const metadata = metadataFor("/contactus", "Contact AM Service Solution | Book a repair in Chennai",
  "Call +91 7550052019 or send a service request with your appliance model, location and the problem you need help with in Chennai.");

const ContactUs = async () => {
  const brandData = await getBrands();
  return (
    <>
      <MainNavbar brandData={brandData} isMainHome={true} />
      <PageSeo path="/contactus" type="ContactPage" name={metadata.title} />
      <ContactUsPage />
    </>
  );
};

export default ContactUs;
