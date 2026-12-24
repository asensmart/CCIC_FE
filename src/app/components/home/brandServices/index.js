"use client";
import { whatsapp } from "@/app/lib/phone.mjs";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import { Icons } from "@/assets/icons/icons";

const BrandServices = ({ brand }) => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 620,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white">
      <h2 className="text-center text-4xl text-blue-600 font-bold">
        <span className="text-black">Brand </span>Service
      </h2>
      <Slider {...settings} className="text-orangeText pe-8 h-[700px]">
        {brand?.map((item) => (
          <div
            key={item?._id}
            className="h-[100%] pe-5 ms-5 my-5 text-black flex flex-col transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-700 hover:-translate-y-4"
          >
            <div className="relative shadow-lg  hover:shadow-gray-400 border border-borderClr mx-1 rounded-2xl">
              {/* <div className="relative shadow-lg hover:shadow-[0_5px_5px_0px] hover:shadow-orangeText border border-borderClr mx-1 rounded-2xl"> */}
              <div className="relative border-b border-borderClr w-[100%]">
                <Image
                  src={item?.sideThumbnail}
                  alt={item.brandName + " repair in Chennai"}
                  width={480}
                  height={300}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="rounded-2xl w-[100%] h-[300px] object-cover"
                />
                <div className="flex justify-center">
                  <div className="absolute -bottom-8 shadow-2xl rounded-xl p-3 bg-white w-32 h-20 flex items-center justify-center">
                    <Image
                      src={item?.brandLogo}
                      alt={item.brandName + " logo"}
                      width={70}
                      height={52}
                      className="object-contain max-h-full"
                    />
                  </div>
                </div>
              </div>
              <div className="text-center py-8 px-3">
                <div className="h-[155px] overflow-hidden mt-2">
                  <h3 className="font-bold text-2xl">{item?.brandName}</h3>
                  <div className="more-info text-xl">{item.metaTitle}</div>
                </div>
                <div className="flex justify-between items-end mt-3 px-3">
                  <Link href={item.slug} prefetch={false} aria-label={"Book " + item.brandName + " repair"}>
                    <button className="py-2 px-3 text-blue-600 rounded-2xl border border-blue-600 hover:bg-blue-600 hover:text-white hover:transition-all hover:ease-in hover:duration-200">
                      <b>Book Now</b>
                    </button>
                  </Link>
                  <Link href={whatsapp(item.contactNumber)}>
                    <div className="flex flex-col justify-center items-center text-whatsapp hover:text-green-500">
                      <div>
                        <Icons.whatsApp size={35} />
                      </div>
                      <div className="text-blue-600">Contact Us</div>
                    </div>
                  </Link>
                </div>
              </div>
              <p className="absolute bottom-0 right-0 bg-blue-600 rounded-br-2xl text-white p-1 flex items-center">
                <span className="mr-1">{item?.overallRating}</span>{" "}
                <Icons.star color="#ffff00" size={15} />
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default BrandServices;
