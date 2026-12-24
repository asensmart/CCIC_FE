import Link from "next/link";
import { readApi } from "@/app/lib/api.mjs";
import { cleanRatings } from "@/app/lib/ratings.mjs";

export default async function Ratings({ id, back = "/", heading = "Customer reviews in Chennai" }) {
  const rows = await readApi("ratings", { id }).catch(() => null);
  const ratings = cleanRatings(rows);
  return (
    <section className="bg-white p-5 text-black">
      <h1 className="text-3xl font-bold mb-4">{heading}</h1>
      <Link href={back} className="underline">Back to service details</Link>
      {!rows ? <p role="alert">Unable to load ratings.</p> :
        !ratings.length && <p>No ratings yet.</p>}
      {ratings.map(({ _id, rating, comment, createdAt }, index) => (
        <article key={_id || index} className="py-3 border-b">
          <span aria-label={rating + " out of 5 stars"} className="text-amber-600">
            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
          </span>{" "}
          {createdAt && <time dateTime={createdAt}>{new Date(createdAt).toLocaleDateString("en-IN", {
            dateStyle: "medium", timeZone: "Asia/Kolkata",
          })}</time>}
          <p>{comment}</p>
        </article>
      ))}
    </section>
  );
}
