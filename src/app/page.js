import HomeCom from "./components/home/HomeCom";
import { getBrands, optionalList } from "./lib/server";
import { cleanRatings, summarize } from "./lib/ratings.mjs";
import { metadataFor, PageSeo } from "./lib/Seo";
import { faqs } from "./lib/homeFaqs";

export const revalidate = 300;

export const metadata = metadataFor("/", "TV Repair in Chennai | AM Service Solution",
  "Book doorstep TV repair in Chennai. Find your brand and locality, check customer reviews and contact AM Service Solution about display, sound or power problems.");

export default async function Home() {
  const [brands, rows] = await Promise.all([getBrands(true), optionalList("ratings")]);
  const ratings = cleanRatings(rows);
  return (
    <>
      <PageSeo path="/" name={metadata.title} faqs={faqs.map(({ question, answer }) => ({
        name: question, acceptedAnswer: { text: answer },
      }))} />
      <HomeCom data={brands} summary={summarize(ratings)} preview={ratings.slice(0, 3)} />
    </>
  );
}
