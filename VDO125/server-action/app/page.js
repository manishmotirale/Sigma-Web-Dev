"use client";
import { submitAction } from "@/actions/form";
import { useRef } from "react";

export default function Home() {
  let ref = useRef();
  return (
    <div className="flex w-2/3 mx-auto my-12">
      <form ref={ref} action={(e) => { submitAction(e); ref.current.reset() }}>
        <div>
          <label htmlFor="name">Name</label>
          <input name="name" id="name" type="text" className="text-white mx-4" />
        </div>

        <div>
          <label htmlFor="add">Address</label>
          <input name="add" id="add" type="text" className="text-white mx-4 " />
        </div>

        <div>
          <button className="border-white px-3">Submit</button>
        </div>
      </form>
    </div>
  );
}
