"use client";
import { whatsapp } from "@/app/lib/phone.mjs";
import { Icons } from "@/assets/icons/icons";
import React, { useState } from "react";
import { faqs } from "@/app/lib/homeFaqs";
import HomeAbout from "./HomeAbout.js";
import Link from "next/link";
import MainNavbar from "../shared/Nav/Navbar.js";
import BrandServices from "./brandServices/index.js";
import OurServices from "./ourServices/index.js";
import BannerContent from "./banner/index.js";
import BookService from "./bookService/index.js";
import WhyChooseUs from "./whyChooseUs/index.js";
import BookCallService from "../shared/BookService.js";
import ServiceAreaBrand from "./homeServiceBrand/index.js";
import HomeParaContent from "./HomeParaContent.js";
import RatingCom from "../shared/RatingCom";

const HomeCom = ({ data, summary, preview }) => {
  const [score, setScore] = useState(summary?.ratingValue);

  return (
    <div className="bg-white">
      <MainNavbar brandData={data} isMainHome={true} />
      {/* Banner Section */}
      <BannerContent score={score} />

      {/* Rating */}
      <RatingCom initialRows={preview} initialCount={summary?.ratingCount} onScore={setScore} />

      {/* About Us */}
      <HomeAbout />

      {/*  Our Services */}
      <OurServices />

      {/* Brnad Services */}
      <BrandServices brand={data} />


      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* How to Book Service */}
      <BookService />

      {/* Home Para Content */}
      <HomeParaContent />

      {/* // Place this component here: */}
      <AccordionFAQ />

      {/* Book Call Service */}
      <BookCallService />

      {/* Brand Service Area */}
      <ServiceAreaBrand brand={data} />

      <div className="px-8 pb-8">
        <iframe title="Chennai service area"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248756.07885882704!2d80.20867324999999!3d13.04752545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1755428840471!5m2!1sen!2sin"
          width={0}
          height={300}
          style={{ border: 0, width: "100%" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      {/* Whatsapp icon for mobile */}
      <div className="lg:hidden block">
        <Link aria-label="Call AM Service Solution" href="tel:+917550052019">
          <div className="fixed bottom-24 right-3 text-white p-4 bg-blue-600 rounded-full">
            <Icons.phone size={24} />
          </div>
        </Link>
        <Link aria-label="Message us on WhatsApp" href={whatsapp()}>
          <div className="fixed bottom-4 right-3 text-white p-4 bg-green-600 rounded-full">
            <Icons.whatsApp size={28} />
          </div>
        </Link>
      </div>
    </div>
  );
};

function AccordionFAQ() {
  const [openIndex, setOpenIndex] = useState(null);



  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="px-4 mb-4">
      <h2 className="text-center text-4xl text-blue-600 font-bold">FAQs</h2>
      <section>
        <ul className="space-y-4 text-gray-800">
          {faqs.map((faq, idx) => (
            <li key={idx} className="border-b pb-2">
              <button
                type="button"
                className="w-full text-left font-semibold py-2 focus:outline-hidden flex justify-between items-center"
                aria-expanded={openIndex === idx}
                onClick={() => toggle(idx)}
              >
                <span>{faq.question}</span>
                <span>{openIndex === idx ? "-" : "+"}</span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${openIndex === idx
                  ? "max-h-full opacity-100 mt-2"
                  : "max-h-0 opacity-0"
                  } text-gray-700`}
                style={{
                  transitionProperty: "max-height, opacity, margin-top",
                }}
              >
                <div>{faq.answer}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
export default HomeCom;
