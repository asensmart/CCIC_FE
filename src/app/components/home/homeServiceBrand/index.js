"use client";
import React from "react";
import { Icons } from "@/assets/icons/icons";
import Link from "next/link";
import Image from "next/image";

const ServiceAreaBrand = ({ brand }) => {
  return (
    <div className={"px-8 pb-3 align_me "}>
      <h2 className="text-center text-4xl text-black font-bold">
        Service <span className="text-blue-600">Area</span>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
        {brand?.map((item) => (
          <div key={item?._id} className="mt-1">
            <Link prefetch={false} href={`${item?.slug}`}>
              <h3 className={"flex"}>
                <span className="flex items-start md:items-center pt-1 md:pt-0">
                  <Icons.location className=" text-blue-600" />
                </span>
                <span className="text-left text-black">
                  {item?.brandName?.toUpperCase()} Service Centre
                </span>
              </h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceAreaBrand;
