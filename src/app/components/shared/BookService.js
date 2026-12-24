import { whatsapp } from "@/app/lib/phone.mjs";
import { Icons } from "@/assets/icons/icons";
import Link from "next/link";
import React from "react";

const BookCallService = ({ whatsAppNum }) => {
  // whatsAppNum ? whatsAppNum : (whatsAppNum = "7550052019");
  return (
    <div className="flex justify-center pb-2">
      <div className="border-4 border-l-blue-600 shadow-lg rounded-lg p-3">
        <h2 className="text-2xl text-black text-center">
          Book a Service Today!
        </h2>
        <p className="text-black text-center">Share your appliance model and locality to request a visit.</p>
        <div className="flex justify-center items-center mt-2">
          <Link href={whatsapp()}>
            <button className="flex justify-center items-center px-3 py-2 rounded-full bg-green-600 hover:bg-green-700">
              <Icons.whatsApp size={36} className="text-white me-2" />{" "}
              <span className="font-bold text-base text-white">
                Get More Details
              </span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCallService;
