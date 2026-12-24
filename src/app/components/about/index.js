import Link from "next/link";
import Image from "next/image";
import aboutBanner from "@/assets/images/HomeAboutBanner 22-09.jpg";
import aboutImg from "@/assets/images/HomeAbuotImg.jpg";

const AboutContent = ({ name, isHome, heading }) => {
  return (
    <div className="bg-white">
      <Image alt="" preload sizes="100vw" className="w-[100%]" src={aboutBanner} />
      <div className="mt-4">
        <h1 className="text-orangeText text-4xl font-bold text-center">
          {heading || "About AM Service Solution in Chennai"}
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr]">
          <div className="flex justify-center">
            <Image src={aboutImg} alt="Appliance repair services in Chennai" width={500} />
          </div>
          <div className="text-black p-4">
            <p>AM Service Solution handles {isHome ? "TV and appliance" : name} repair enquiries in Chennai.</p>
            <h2 className="font-semibold text-xl mt-5">Before you request a visit</h2>
            <p>Share your model, the problem and your locality. If the issue comes and goes, note when it happens and whether a message appears on the screen.</p>
            <h2 className="font-semibold text-xl mt-5">Questions for the service team</h2>
            <p>Check the inspection charge for your address. Ask whether parts are available, how long the work may take and what the estimate includes.</p>
            <div className="flex flex-wrap gap-4 mt-5 text-blue-800 underline">
              <Link href="/contactus">Contact AM Service Solution</Link>
              <Link href="/repair-guide">Compare estimates</Link>
              <Link lang="ta" href="/ta/repair-guide">தமிழில் படிக்கவும்</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
