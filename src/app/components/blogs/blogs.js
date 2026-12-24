import { blogPath } from "@/app/lib/seo.mjs";
import Image from "next/image";
import Link from "next/link";
import { readApi } from "@/app/lib/api.mjs";

const BlogsPage = async () => {
  const rows = await readApi("blogs").catch(() => null);
  if (!Array.isArray(rows)) return <p role="alert">Unable to load blogs.</p>;
  const data = rows.filter(blog => blog?._id && typeof blog.blogTitle === "string");
  return (
    <div className="bg-gray-100 p-4 min-h-screen ">
      <h1 className="text-2xl font-bold mb-4 text-center text-black">TV repair guides</h1>

      <div className="text-black grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {data.map((blog) => (
          <Link
            key={blog?._id}
            href={blogPath(blog)}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            {blog.thumbnail && <Image
              src={blog?.thumbnail}
              alt={blog.blogTitle}
              width={480}
              height={270}
              sizes="(min-width: 1024px) 20vw, (min-width: 768px) 50vw, 100vw"
              className="w-[100%] h-[50%] object-contain"
            />}
            <div className="p-4">
              <h2 className="text-lg font-bold mb-2 text-black">
                {blog.blogTitle}
              </h2>
              <div className="text-gray-600 text-sm line-clamp-3">
                {blog?.shortDescription}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
