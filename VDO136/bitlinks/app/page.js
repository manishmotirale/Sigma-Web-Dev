import Image from "next/image";
import { Poppins } from "next/font/google";
import Link from "next/link";

const ppo = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "700",
});

export default function Home() {
  return (
    <main className="min-h-screen bg-purple-100 flex flex-col items-center overflow-x-hidden">
      {/* Hero Section */}
      <section className="container mx-auto grid md:grid-cols-2 flex-grow items-center justify-center p-8">
        <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-purple-900 leading-tight ${ppo.className}`}
          >
            The best URL shortener in the world
          </h1>
          <p className="text-base sm:text-lg text-gray-700 px-4 md:px-0 md:pr-12">
            We are the most straightforward URL shortener in the world. Most of
            the URL shorteners will track you or ask for your details for login.
            We understand your needs and have created this URL shortener.
          </p>
          <div className="flex gap-4 mt-4 text-white">
            <Link href={"/shorten"}>
              <button className="bg-purple-600 hover:bg-purple-700 transition-colors rounded-lg shadow-lg px-6 py-3 font-bold text-lg">
                Try Now 🚀
              </button>
            </Link>
            <Link href={"/github"}>
              <button className="bg-gray-700 hover:bg-gray-800 transition-colors rounded-lg shadow-lg px-6 py-3 font-bold text-lg">
                Github
              </button>
            </Link>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative h-64 md:h-96 w-full mt-8 md:mt-0 flex justify-center items-center">
          <Image
            className="object-contain mix-blend-darken"
            alt="Image vector"
            src={"/vector.jpg"}
            fill={true}
          />
        </div>
      </section>
    </main>
  );
}
