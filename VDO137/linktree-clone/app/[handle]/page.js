// app/[handle]/page.js
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function Page({ params }) {
  const handle = params.handle;
  const client = await clientPromise;
  const db = client.db();
  const collection = db.collection("links");

  const item = await collection.findOne({ handle });
  if (!item) return notFound();

  const links =
    Array.isArray(item.links) && item.links.length ? item.links : [];

  return (
    <div className="relative flex min-h-screen justify-center items-start py-10">
      {/* Background Grid + Radial Gradient */}
      <div
        className="absolute bg-purple-300 inset-0 -z-10 h-full w-full
        bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),
                linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)]
        bg-[size:6rem_4rem]"
      >
        <div
          className="absolute inset-0
          bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"
        ></div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center gap-4">
        <img
          src={item.pic || "/default-profile.png"}
          alt={item.handle}
          className="w-32 h-32 rounded-full object-cover"
        />
        <span className="font-bold text-xl">@{item.handle}</span>
        <p className="w-80 text-center">
          {item.desc || "No description provided."}
        </p>

        <div className="flex flex-col mt-4 gap-3 w-full max-w-xs">
          {links.length ? (
            links.map((link, index) => (
              <Link key={index} href={link.link} target="_blank">
                <div
                  className="focus:outline-none text-white bg-purple-700 hover:bg-purple-800
                             focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm
                             px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700
                             dark:focus:ring-purple-900 cursor-pointer transition transform
                             hover:scale-105 active:scale-95"
                >
                  {link.linktext}
                </div>
              </Link>
            ))
          ) : (
            <p className="text-center text-gray-700">No links available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
