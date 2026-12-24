import Link from "next/link";
import NavbarBrand from "../components/NavbarBrand";
import BrandMobileNav from "../components/home/brandMobileNav.js";
import { menus } from "../datas/catMenus";
import { Icons } from "@/assets/icons/icons";
import React from "react";
import { required, optionalList } from "@/app/lib/server";

export default async function RootLayout({ children, params: routeParams }) {
  const params = await routeParams;
  const [getBrand, categories] = await Promise.all([
    required("brand", { brandName: params.brand }),
    optionalList("category/brand", { brandName: params.brand }),
  ]);

  return (
    <>
      <BrandMobileNav
        menus={menus}
        data={categories}
        brandName={getBrand?.slug}
        brandColor={getBrand?.color}
      />
      <div className="sticky top-0 shadow-lg bg-white z-50 lg:block hidden">
        <NavbarBrand
          brand={{ brandName: getBrand.brandName, brandLogo: getBrand.brandLogo }}
          category={categories}
          brandName={getBrand?.slug}
        />
      </div>
      {children}
      <nav aria-label="Brand services" className="bg-white flex flex-wrap justify-center gap-5 p-4 text-blue-700 underline">
        <Link href={getBrand.slug + "/aboutus"}>About our service</Link>
        <Link href={getBrand.slug + "/contactus"}>Request a repair</Link>
        <Link href={getBrand.slug + "/ratings"}>Customer reviews</Link>
        <Link href="/blog">Repair guides</Link>
      </nav>
      {/* Whatsapp icon for mobile */}
      {/* <div className="lg:hidden block">
        <Link href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUM}`}>
          <div className="fixed bottom-24 right-3 text-white p-4 bg-blue-500 rounded-full">
            <Icons.phone size={24} />
          </div>
        </Link>
        <Link href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUM}`}>
          <div className="fixed bottom-4 right-3 text-white p-4 bg-green-600 rounded-full">
            <Icons.whatsApp size={28} />
          </div>
        </Link>
      </div> */}
    </>
  );
}
