import { whatsapp } from "@/app/lib/phone.mjs";
import { articleBody } from "@/app/lib/article.mjs";
import { Icons } from "@/assets/icons/icons";
import Image from "next/image";

import React from "react";

const BrandContent = ({ data }) => {
  return (
    <div className="lg:mt-16 mt-4">
      <div className="grid grid-cols-1 py-5 px-2 bg-white">
        {/* <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_2fr] py-5 px-2 bg-white"> */}

        <div className="text-black p-2">
          <div
            dangerouslySetInnerHTML={{ __html: articleBody(data?.moreInfo) }}
            className="repair-content mt-3"
          ></div>
          <a href={whatsapp()} className="inline-flex items-center bg-green-600 text-white p-3 rounded-3xl">
            <Icons.whatsApp size={30} />
            <span className="ms-2 font-bold">Message us on WhatsApp</span>
          </a>
        </div>

        <div
          className="sm:mb-11 sm:flex sm:justify-center"
          style={{ height: "fit-content" }}
        >
          {data?.sideThumbnail && (
            <Image src={data.sideThumbnail} alt={data.sideImageAltName || data.title}
              width={500} height={350} sizes="(max-width: 540px) 94vw, 500px"
              className="h-auto max-w-full" />
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandContent;
