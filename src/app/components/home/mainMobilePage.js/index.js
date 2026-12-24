"use client";
import { Icons } from "@/assets/icons/icons";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import Drawer from "react-modern-drawer";
import logo from "@/assets/images/logo.png";
import { useRouter } from "next/navigation";

const MainMobNav = ({ menus, data, brandName, isMainHome, brandColor }) => {

  const router = useRouter();
  const drawerId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const toggleDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <>
      <div className="lg:hidden block sticky top-0 bg-white shadow-lg z-50">
        <div className="grid grid-cols-[1fr_5fr]">
          <div
            onClick={toggleDrawer}
            className="text-black flex items-center p-2"
            role="button"
          >
            <Icons.menuDrawer className={`w-[100%] h-[90%]`} />
          </div>
          <div className="text-black flex justify-center me-12 items-center py-2">
            <div
              onClick={() =>
                router.push(brandName || "/")
              }
            >
              {brandName != undefined ? (
                // style={{ color: brandColor }}
                <p className="font-bold text-3xl text-black" style={{ color: brandColor }}>
                  {(data[0]?.brandName || brandName.slice(1)).toUpperCase()}
                </p>
              ) : (
                <Image
                  src={logo}
                  alt={"AM Service Solution"}
                  title={"AM Service Solution"}
                  className="w-[80%] h-auto ms-4" sizes="55vw"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <Drawer
        customIdSuffix={drawerId}
        open={isOpen}
        onClose={toggleDrawer}
        direction="left"
        className="bla bla bla"
      >
        <div className="text-black p-4 border-b">
          {brandName == undefined ? (<Image
            src={logo}
            alt="AM Service Solution"
            className="w-[80%] ms-4"
          />) : (<div className="text-3xl font-bold text-center">{(data[0]?.brandName || brandName.slice(1)).toUpperCase()}</div>)}
        </div>
        <div className="text-black">
          {menus?.map((menu) =>
            menu?.name === "Brands" ? (
              <MobileLinkNav key={menu?.id} menu={menu} data={data} />
            ) : menu?.name === "Category" ? (
              <MobileLinkNav
                key={menu?.id}
                menu={menu}
                data={data}
                brandName={brandName}
              />
            ) : (
              <Link
                key={menu?.id}
                href={brandName ? brandName + (menu.name === "Home" ? "" : menu.slug) : menu.slug}
              >
                <div
                  href={menu?.slug}
                  className="px-2 py-2 text-xl hover:bg-blue-600 hover:text-white transition-all hover:transition-all ease-in-out hover:ease-in-out duration-200 hover:duration-200"
                >
                  {menu?.name}
                </div>
              </Link>
            )
          )}
        </div>
      </Drawer>
    </>
  );
};

const MobileLinkNav = ({ menu, data, brandName }) => {
  return (
    <div className="space-y-2 ">
      <div
        className="group flex flex-col gap-2 rounded-lg text-black"
        tabIndex="1"
      >
        <div className="cursor-pointer ">
          <div className="flex items-center justify-between text-xl hover:text-white hover:bg-blue-600 p-2">
            <div>{menu?.name !== "Category" ? "Brands" : "Category"}</div>
            <div>
              <Icons.dropDownIcon
                size={24}
                className="transition-all group-focus:-rotate-180"
              />
            </div>
          </div>
        </div>
        <div className="px-2 invisible h-auto max-h-0 items-center opacity-0 transition-all group-focus:visible group-focus-visible:invisible group-focus:max-h-screen group-focus:opacity-100 group-focus:duration-1000">
          {data?.length !== 0 ? (
            data?.map((link) => (
              <Link
                key={link?._id}
                prefetch={false}
                href={
                  menu?.name !== "Category"
                    ? link.slug
                    : brandName + link.slug
                }
                className="hover:text-blue-600"
              >
                <div className="font-bold text-xl">
                  {menu?.name !== "Category"
                    ? link?.brandName?.toUpperCase()
                    : link?.categoryName?.toUpperCase()}
                </div>
              </Link>
            ))
          ) : (
            <div role="button" className="p-2 ">
              No Datas!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainMobNav;
