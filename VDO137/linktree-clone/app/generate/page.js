"use client";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";

const Generate = () => {
  const searchParams = useSearchParams();

  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [handle, sethandle] = useState(searchParams.get("handle"));
  const [pic, setpic] = useState("");
  const [desc, setdesc] = useState("");

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) =>
      initialLinks.map((item, i) => (i === index ? { link, linktext } : item))
    );
  };

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]));
  };

  const submitLinks = async () => {
    const raw = JSON.stringify({ links, handle, pic, desc });
    console.log(raw);

    try {
      const r = await fetch("/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: raw,
      });
      const result = await r.json();

      if (result.success) {
        toast.success(result.message);
        setLinks([{ link: "", linktext: "" }]);
        setpic("");
        sethandle("");
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      toast.error("Server error! Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="bg-[#E9C0E9] min-h-screen grid grid-cols-2">
      {/* Left Column */}
      <div className="col1 flex justify-center items-center flex-col text-gray-900 mt-30">
        <div className="flex flex-col gap-5 my-8">
          <h1 className="font-bold text-4xl animate-fade-in">
            Create your Bittree
          </h1>

          {/* Step 1 */}
          <div className="item">
            <h2 className="font-semibold text-2xl">
              Step 1: Claim your Handle
            </h2>
            <div className="mx-4">
              <input
                value={handle || ""}
                onChange={(e) => sethandle(e.target.value)}
                className="px-4 py-2 my-2 focus:outline-pink-500 rounded-full transition transform hover:scale-105"
                type="text"
                placeholder="Choose a Handle"
              />
            </div>
          </div>

          {/* Step 2 */}
          <div className="item">
            <h2 className="font-semibold text-2xl">Step 2: Add Links</h2>
            {links.map((item, index) => (
              <div key={index} className="mx-4">
                <input
                  value={item.linktext || ""}
                  onChange={(e) =>
                    handleChange(index, item.link, e.target.value)
                  }
                  className="px-4 py-2 mx-2 my-2 focus:outline-pink-500 rounded-full transition transform hover:scale-105"
                  type="text"
                  placeholder="Enter link text"
                />
                <input
                  value={item.link || ""}
                  onChange={(e) =>
                    handleChange(index, e.target.value, item.linktext)
                  }
                  className="px-4 py-2 mx-2 my-2 focus:outline-pink-500 rounded-full transition transform hover:scale-105"
                  type="text"
                  placeholder="Enter link"
                />
              </div>
            ))}
            <button
              onClick={addLink}
              className="p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl hover:scale-105 transition transform duration-300 active:scale-95"
            >
              + Add Link
            </button>
          </div>

          {/* Step 3 */}
          <div className="item">
            <h2 className="font-semibold text-2xl">
              Step 3: Add Picture and Description
            </h2>
            <div className="mx-4 flex flex-col">
              <input
                value={pic || ""}
                onChange={(e) => setpic(e.target.value)}
                className="px-4 py-2 mx-2 my-2 focus:outline-pink-500 rounded-full transition transform hover:scale-105"
                type="text"
                placeholder="Enter link to your Picture"
              />
              <input
                value={desc || ""}
                onChange={(e) => setdesc(e.target.value)}
                className="px-4 py-2 mx-2 my-2 focus:outline-pink-500 rounded-full transition transform hover:scale-105"
                type="text"
                placeholder="Enter description"
              />
              <button
                disabled={!pic || !handle || !links[0].linktext}
                onClick={submitLinks}
                className="disabled:bg-slate-500 p-5 py-2 mx-2 w-fit my-5 bg-slate-900 text-white font-bold rounded-3xl hover:scale-105 transition transform duration-300 active:scale-95"
              >
                Create your BitTree
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="col2 w-full h-screen bg-[#E9C0E9] flex justify-center items-center mt-20">
        <img
          className="h-full object-contain animate-fade-in"
          src="/generate.png"
          alt="Generate your links"
        />
        <ToastContainer />
      </div>
    </div>
  );
};

export default Generate;
