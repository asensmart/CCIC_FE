import ReadingLinks from "@/app/lib/ReadingLinks";
import { cache } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getBrands, required } from "@/app/lib/server";
import { metadataFor, PageSeo } from "@/app/lib/Seo";
import { blogPath, blogSlug, business, isoDate, origin } from "@/app/lib/seo.mjs";
import BlogPage from "@/app/components/blogs/blog";
import MainNavbar from "@/app/components/shared/Nav/Navbar";

const article = cache(async (slug, id) => {
  if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) notFound();
  const blog = await required("blogs/getBlog", { id });
  const path = blogPath(blog);
  const canonicalSlug = blogSlug(blog);
  if ((slug !== canonicalSlug && slug !== encodeURIComponent(canonicalSlug)) || id !== blog._id) {
    permanentRedirect(path);
  }
  return { blog, path };
});

async function load({ params, searchParams }) {
  return article((await params).id, (await searchParams).blog_id);
}

export async function generateMetadata(props) {
  const { blog, path } = await load(props);
  return metadataFor(path, blog.metaTitle || blog.blogTitle,
    blog.metaDescription || blog.shortDescription || blog.blogTitle, blog.banner, "article");
}

export default async function BlogIndex(props) {
  const [{ blog, path }, brands] = await Promise.all([load(props), getBrands()]);
  const entity = {
    "@type": "BlogPosting", headline: blog.blogTitle, description: blog.metaDescription || blog.shortDescription,
    image: blog.banner?.replace(/^http:/, "https:"), datePublished: isoDate(blog.createdAt),
    dateModified: isoDate(blog.updatedAt), mainEntityOfPage: origin + path,
    author: { "@id": business["@id"] }, publisher: { "@id": business["@id"] },
  };
  return (
    <>
      <MainNavbar brandData={brands} isMainHome />
      <PageSeo path={path} name={blog.blogTitle} type="WebPage" parents={[["/blog", "Repair guides"]]} entity={entity} />
      <BlogPage data={blog} />
      <ReadingLinks currentId={blog._id} />
      <p className="bg-white text-black p-4">
        Need help in Chennai? <Link className="underline" href="/contactus">Request a repair</Link>
        {" or "}<Link className="underline" href="/blog">browse more repair guides</Link>.
      </p>
    </>
  );
}
