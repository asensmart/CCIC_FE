import Image from "next/image";
import aboutImg from "@/assets/images/HomeAbuotImg.jpg";
import Link from "next/link";

const HomeAbout = () => {
  const aboutData = [
    { title: "Choose a service page", description: "Find your TV brand below. On the brand page, check the listed service areas for your locality." },
    { title: "Describe the fault", description: "Mention the model and screen size. If sound continues when the picture disappears, include that detail in your enquiry." },
    { title: "Confirm your appointment", description: "Give your PIN code and ask about the visit time, inspection fee and whether the TV needs to be taken away." },
  ];

  return (
    <>
      <h2 className="mt-4 text-center md:text-3xl text-xl font-bold text-black">
        Doorstep TV repair and customer support
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_2fr] px-2 bg-white">
        <div className="sm:flex sm:justify-center flex items-center">
          <Image
            src={aboutImg}
            alt="TV service in Chennai"
            // className="dark:invert"
            width={500}
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
        </div>
        <div className="text-black text-xl p-2 flex flex-col justify-center">

          <div>
            {aboutData.map((data, index) => (
              <section key={index} className="mb-2">
                <h3 className="font-bold text-xl">{data.title}</h3>
                <p className="text-base">{data.description}</p>
              </section>
            ))}
          </div>
          <Link className="text-blue-800 underline" href="/aboutus">About AM Service Solution</Link>
        </div>
      </div>

    </>
  );
};

export default HomeAbout;
