import { business } from "@/app/lib/seo.mjs";
import Link from "next/link";
import React from "react";
import { Icons } from "@/assets/icons/icons";

const Footer = () => {
  const QLinks = [
    { id: 1, name: "Home", link: "/" },
    { id: 11, name: "About Us", link: "/aboutus" },
    { id: 2, name: "Contact Us", link: "/contactus" },
    { id: 7, name: "Repair costs and choices", link: "/repair-guide" },
    { id: 8, name: "தமிழில் டிவி சேவை வழிகாட்டி", link: "/ta/repair-guide" },
    { id: 5, name: "Repair guides", link: "/blog" },
    { id: 6, name: "Customer reviews", link: "/ratings" },
    { id: 3, name: "Privacy Policy", link: "/privacypolicy" },
    { id: 4, name: "Disclaimer", link: "/disclaimer" },
  ];
  return (
    <footer>
      <div className="py-4 bg-slate-600 text-slate-100">
        {/* <div className="py-4 bg-gradient-to-r from-slate-600 to-slate-600 text-white"> */}
        <div className="grid gap-5 lg:grid-cols-3 md:grid-cols-2 py-4 px-6">
          <div className="flex justify-start items-center">
            <section>
              <h2 className="text-xl font-bold">{business.name}</h2>
              <p>Doorstep TV and appliance repair in Chennai. When booking, share your
                locality, model number and a description of the problem so the team can
                check availability and discuss repair options.</p>
            </section>
          </div>
          <div className="mx-0">
            <h2 className="font-bold text-xl">QUICK LINKS</h2>
            <ul className="list-disc ms-5">
              {QLinks.map((link) => (
                <li key={link.id}>
                  <Link lang={link.id === 8 ? "ta" : undefined} href={link.link} className="hover:underline">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-bold text-xl">CONTACT US</h2>
            <a
              href="https://maps.app.goo.gl/EZ25fEBQjzQypbJy6"
              className="flex items-center justify-start py-1 hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
            >
              <span className="mr-2">
                <Icons.location size={28} />
              </span>
              {business.address.streetAddress}, Chennai, Tamil Nadu {business.address.postalCode}
            </a>
            <a
              href={"tel:" + business.telephone}
              className="flex items-center justify-start py-1 hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
            >
              <span className="mr-2">
                <Icons.phone size={24} />
              </span>
              +91 7550052019
            </a>
            <a
              href="mailto:customercareinchennai@gmail.com"
              className="flex items-center justify-start py-1 hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
            >
              <span className="mr-2">
                <Icons.mailIcon size={24} />
              </span>
              customercareinchennai@gmail.com
            </a>
            <div className="flex items-center py-1 space-x-3">
              <a
                href="https://www.instagram.com/amservicesolution/"
                aria-label="instagram"
                target="_blank"
                className="size-8 rounded-full bg-linear-to-br from-pink-500 to-yellow-500 flex items-center justify-center text-white"
              >
                <Icons.instagram size={24} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582671137751&sk=about"
                aria-label="facebook"
                target="_blank"
                className="hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
              >
                <Icons.facebook size={24} />
              </a>
              <a
                href="https://x.com/ServicecenterC"
                aria-label="x"
                target="_blank"
                className="font-bold text-[24px] bg-slate-500 px-2 rounded hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
              >
                X
              </a>
              {/* <a
                href="https://linkedin.com"
                target="_blank"
                className="hover:text-blue-500 transition-all hover:transition-all ease-in-out hover:ease-in-out duration-500 hover:duration-500"
              >
                <Icons.linkedin size={24} />
              </a> */}
              <a
                href="https://www.youtube.com/@tvservicecenterinchennai8309"
                aria-label="youtube"
                target="_blank"
                className="text-[#ff0000]"
              >
                <Icons.youtube size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-borderClr px-3 py-2 text-black text-sm">
        © 2022 Customer Care Chennai . All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
