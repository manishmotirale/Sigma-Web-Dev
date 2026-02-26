// Understanding next/navigation module in Next.js

"use client";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { use } from "react";

export default function Home() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (
    <div>
      hey this is {pathname} and blog is {searchParams.get("blog")} and utm source is {searchParams.get("utm_source")}
    </div>
    
  );
}
