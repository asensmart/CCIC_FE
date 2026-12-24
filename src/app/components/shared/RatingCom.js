"use client";
import { Rating } from "@smastrom/react-rating";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { readApi } from "@/app/lib/api.mjs";
import { cleanRatings, summarize, validateReview } from "@/app/lib/ratings.mjs";

const RatingCom = ({ data, initialRows = [], initialCount = 0, onScore }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [commentErr, setCommentErr] = useState("");
  const [ratData, setRatData] = useState(initialRows);
  const [count, setCount] = useState(initialCount);
  const [saving, setSaving] = useState(false);
  const [revision, setRevision] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const id = data?._id;

  useEffect(() => {
    if (!id && !revision) return;
    let active = true;
    readApi("ratings", { id }, { cache: "no-store" })
      .then(rows => {
        if (!active) return;
        if (!Array.isArray(rows)) throw new Error("Invalid ratings");
        const ratings = cleanRatings(rows);
        setRatData(ratings.slice(0, 3));
        setCount(ratings.length);
        setLoadError(false);
        onScore?.(summarize(ratings)?.ratingValue);
      })
      .catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [id, revision, onScore]);

  async function submit() {
    if (saving) return;
    const error = validateReview(rating, comment);
    setCommentErr(error);
    if (error) return;
    setSaving(true);
    try {
      const endpoint = id ? "postRating" : "HomePostRating";
      await axios.post(process.env.NEXT_PUBLIC_API_URL + "/post/" + endpoint, {
        rating, comment: comment.trim(), ...(id && { brandId: id }),
      }, { timeout: 10000 });
      setComment("");
      setRating(0);
      setRevision(value => value + 1);
    } catch {
      setCommentErr("Failed to submit comment. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="p-2 text-black">
      <h2 className="text-2xl text-center font-bold mt-3">Rating and comments</h2>
      <div className="flex items-center">
        <Rating style={{ maxWidth: 200 }} value={rating} isDisabled={saving}
          onChange={value => { setRating(value); setCommentErr(""); }} />
        <span className="ms-3">{count} Ratings</span>
      </div>
      <textarea
        className="p-2 w-full textAreaBox text-black"
        rows="1"
        placeholder="Add a comment"
        aria-label="Add a comment"
        disabled={saving}
        value={comment}
        onChange={event => { setComment(event.target.value); setCommentErr(""); }}
      />
      {commentErr && <p role="alert" className="text-red-600 text-sm">{commentErr}</p>}
      <div className="flex justify-end">
        <button type="button" disabled={saving} onClick={submit}
          className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl disabled:opacity-50">
          {saving ? "Submitting…" : "Add comment"}
        </button>
      </div>
      {loadError && <p role="alert">Could not refresh ratings. Please reload the page.</p>}
      {ratData.map((item, index) => (
        <div className="p-2 border-b" key={item._id ?? index}>
          <div className="flex items-center">
            <Rating style={{ width: 120 }} value={item.rating} readOnly />
            {item.createdAt && (
              <time className="ms-2 text-xs" dateTime={item.createdAt}>
                {new Date(item.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}
              </time>
            )}
          </div>
          <p>{item.comment}</p>
        </div>
      ))}
      {count > 3 && (
        <div className="flex justify-center m-3">
          <Link href={(data?.slug || "") + "/ratings"}
            className="py-3 px-10 bg-blue-500 hover:bg-blue-600 text-white rounded-xl">
            See all reviews
          </Link>
        </div>
      )}
    </section>
  );
};

export default RatingCom;
