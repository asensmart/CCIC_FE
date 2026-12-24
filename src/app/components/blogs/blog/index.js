import { articleBody } from "@/app/lib/article.mjs";
import { isoDate } from "@/app/lib/seo.mjs";
import Link from "next/link";
import Image from "next/image";
import React from "react";

const BlogPage = ({ data }) => {
  return (
    <div className="bg-gray-100 text-black p-4">
      {data.banner && <Image
        // src={img}
        src={data?.banner}
        alt={data?.blogTitle}
        preload
        sizes="100vw"
        width={1000}
        height={1000}
        className="w-full h-full rounded-lg mb-4"
        // className="w-full h-full object-cover rounded-lg mb-4"
      />}
      <h1 className="text-center text-4xl font-bold underline mt-10">
        {data?.blogTitle}
      </h1>
      <p className="text-gray-600 text-end">
        <Link href="/aboutus" className="underline">AM Service Solution</Link>
        {isoDate(data.createdAt) && <time dateTime={isoDate(data.createdAt)}> · {new Date(data.createdAt)
          .toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" })}</time>}
      </p>
      {data.shortDescription && <p className="my-4 text-lg">{data.shortDescription}</p>}
      <div
        className="repair-content mt-5 text-gray-800"
        dangerouslySetInnerHTML={{ __html: articleBody(data?.moreInfo) }}
      ></div>
    </div>
  );
};

export default BlogPage;
