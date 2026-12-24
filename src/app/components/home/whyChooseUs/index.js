import Image from "next/image";
import { FaCheckCircle } from "@react-icons/all-files/fa/FaCheckCircle";
import { FaUserTie } from "@react-icons/all-files/fa/FaUserTie";
import React from "react";
import whyChooseImg from "@/assets/images/whyChooseUs.webp";

const features = [
  { title: "No picture", desc: "Can you still hear sound? Does the TV menu appear?" },
  { title: "No sound", desc: "Does it happen with one app or channel, or with everything you watch?" },
  { title: "Power problems", desc: "Does the standby light come on, blink or stay off?" },
  { title: "Lines or dark areas", desc: "Do the marks stay in one place, even when the content changes?" },
  { title: "Smart TV issues", desc: "Which app or input is affected? Include the exact error message if one appears." },
  { title: "Intermittent faults", desc: "How long does the TV run before the fault appears? Does it happen every time?" },
];

const WhyChooseUs = () => {
  return (
    <section className="px-4 pb-4 bg-white">
      <div className="mb-3">
        <h2 className="text-center text-3xl font-bold text-blue-600">
          <span className="text-black">What to tell us</span> about your TV
        </h2>
        <p className="text-black text-center text-xl">
          Details to include in your repair request
        </p>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-center">
        {/* Left: image & Card - hidden on desktop */}
        <div className="lg:hidden">
          <div className="flex-1 flex flex-col items-center relative w-full">
            <Image
              src={whyChooseImg}
              alt="AM Service Solution in Chennai"
              width={500}
              height={350}
              className="rounded-lg object-cover w-full max-w-md"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
        {/* Left: Text & Features */}
        <div className="flex-1">
          {/* <a
            href="#why-choose-us"
            className="text-sm text-blue-600 underline mb-2 inline-block"
          >
            WHY CHOOSE US
          </a> */}
          <p className="text-gray-600 mb-6">
            Describe what you see or hear. You do not need to identify a faulty part to send an enquiry.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div>
                  <FaCheckCircle size={18} className="text-blue-500 mt-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Right: Image & Card - hidden on mobile/tab view */}
        <div className="hidden lg:block">
          <div className="flex-1 flex flex-col items-center relative w-full">
            <Image
              src={whyChooseImg}
              alt="AM Service Solution in Chennai"
              width={500}
              height={350}
              className="rounded-lg object-cover w-full max-w-md"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div
              className="absolute top-[5%] left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-lg px-4 py-2 flex items-center gap-2"
              style={{ minWidth: "300px" }}
            >
              <FaUserTie className="text-blue-600 text-xl" />
              <span className="font-semibold text-gray-800 text-sm">
                TV service enquiries in Chennai
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
