import React from "react";
import { FaPhoneAlt } from "@react-icons/all-files/fa/FaPhoneAlt";
import { FaCalendarAlt } from "@react-icons/all-files/fa/FaCalendarAlt";
import { FaTools } from "@react-icons/all-files/fa/FaTools";
import { FaShieldAlt } from "@react-icons/all-files/fa/FaShieldAlt";
import { FaMoneyCheckAlt } from "@react-icons/all-files/fa/FaMoneyCheckAlt";
// import {
//   FaPhoneAlt,
//   FaCalendarAlt,
//   FaTools,
//   FaShieldAlt,
//   FaMoneyCheckAlt,
// } from "@react-icons/all-files/fa";

const steps = [
  {
    icon: <FaPhoneAlt className="text-blue-600 text-2xl md:text-3xl" />,
    title: "Call or Enquire Online",
    description: (
      <>
        <span role="img" aria-label="phone">
          📞
        </span>{" "}
        Dial our customer care number{" "}
        <a href="tel:7550052019" className="font-bold text-blue-700">
          7550052019
        </a>{" "}
        or submit an online service request form on our website.
      </>
    ),
  },
  {
    icon: <FaCalendarAlt className="text-blue-600 text-2xl md:text-3xl" />,
    title: "Schedule a Convenient Slot",
    description:
      "Share your locality and preferred time. Confirm that the team can visit your address.",
  },
  {
    icon: <FaTools className="text-blue-600 text-2xl md:text-3xl" />,
    title: "Technician Visit & Diagnosis",
    description:
      "Ask how the TV will be assessed and what the inspection will cost.",
  },
  {
    icon: <FaShieldAlt className="text-blue-600 text-2xl md:text-3xl" />,
    title: "Check the repair terms",
    description:
      "Ask which parts are needed and what written coverage applies to the parts and labour.",
  },
  {
    icon: <FaMoneyCheckAlt className="text-blue-600 text-2xl md:text-3xl" />,
    title: "Confirm payment details",
    description:
      "Confirm the total, payment method and due date before agreeing to a repair.",
  },
];

const BookService = () => {
  return (
    <div className="bg-white rounded-lg px-8 pt-2 pb-4 mx-3 md:mx-8 shadow-lg my-4">
      <h2 className="text-3xl font-bold text-blue-700 mb-2 text-center flex lg:items-center items-start justify-center gap-2">
        <div>
          <FaTools className="text-blue-600 mt-2" />
        </div>{" "}
        <div>
          <span className="text-black"> How to Book </span>TV Repair Service
        </div>
      </h2>
      <p className="text-gray-700 mb-6 text-lg text-center">
        Booking your home appliance repair service in Chennai is quick and
        hassle-free. Just follow these simple steps:
      </p>
      <div className="space-y-6">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="flex lg:items-center items-start gap-4 bg-blue-50 rounded-md p-4 shadow-xs"
          >
            <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-white border border-blue-200">
              {step.icon}
            </div>
            <div>
              <div className="font-semibold text-blue-800 text-lg mb-1 items-center gap-2">
                <p className="text-blue-600 font-bold">Step {idx + 1}:</p>
                <span className="font-bold lg:font-normal">{step.title}</span>
              </div>
              <div className="text-gray-800 text-base">{step.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookService;
