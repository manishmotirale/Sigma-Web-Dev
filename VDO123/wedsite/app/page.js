import Image from "next/image";

export default function Home() {
  return (
    <div className="container my-5 mx-3 relative h-80 w-80 bg-red-300"> {/* Parent must have relative and size */}
      <Image
        className="object-cover"
        src="http://www.menucool.com/slider/prod/image-slider-3.jpg"
        alt="Slider Image"
        fill
        sizes="100vw"
      />
    </div>
  );
}
