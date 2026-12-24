"use client";
import { Rating } from "@smastrom/react-rating";
import { format } from "date-fns";
import { cleanRatings } from "@/app/lib/ratings.mjs";
import Link from "next/link";

const HomeRatings = ({ data, back = "/" }) => {
  const ratings = Array.isArray(data) ? data : data?.data;
  const ratData = cleanRatings(ratings);

  return (
    <div className="pt-5 bg-white">
      <Link href={back} className="inline-block ms-4 py-3 px-5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl">
        &larr; Back
      </Link>
      {ratData && ratData.length > 0 ? (
        ratData.map((item, index) => (
          <div className="p-2 border-b" key={item?._id || index}>
            <div className="flex items-center">
              <Rating
                style={{ maxWidth: 250, width: 120 }}
                value={item?.rating || 0}
                readOnly
              />
              <span className="ms-2 text-black" style={{ fontSize: 12 }}>
                {item?.createdAt
                  ? format(new Date(item.createdAt), "hh:mma dd-MM-yyyy")
                  : ""}
              </span>
            </div>
            <p className="text-black">{item?.comment}</p>
          </div>
        ))
      ) : (
        <div className="p-2 text-gray-500">No ratings found.</div>
      )}
    </div>
  );
};

export default HomeRatings;
