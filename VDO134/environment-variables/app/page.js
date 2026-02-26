"use client";
import Image from "next/image";

//Environment Variables in Next.js

export default function Home() {
  // console.log("the id is : ", process.env.ID)
  // console.log("the id is : ", process.env.SECRET)
  return (
    <div>
      Hey This is Home Page and the id is {process.env.NEXT_PUBLIC_ID} and
      secret is {process.env.NEXT_PUBLIC_SECRET} and name is{" "}
      {process.env.NEXT_PUBLIC_NAME}
    </div>
  );
}
