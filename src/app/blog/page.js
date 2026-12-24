import { metadataFor, PageSeo } from "../lib/Seo";
import { getBrands } from "@/app/lib/server";
import React from "react";
import BlogPage from "../components/blogs/blogs";
import MainNavbar from "../components/shared/Nav/Navbar";

export const metadata = metadataFor("/blog", "TV repair guides and troubleshooting | AM Service Solution",
  "Explore TV troubleshooting guides, maintenance tips and advice on when to book professional repair in Chennai.");

export const revalidate = 300;

const Blogs = async () => {
  const brandData = await getBrands();
  return (
    <>
      <MainNavbar brandData={brandData} isMainHome={true} />
      <PageSeo path="/blog" type="CollectionPage" name={metadata.title} />
      <BlogPage />
    </>
  );
};

export default Blogs;
