import NavBar from "@/Componets/NavBar";

import fs from "fs/promises";
// import { useState, useEffect } from "react";

export default function Home() {
  // const [count, setcount] = useState(0);
  console.log("I am a component");
  let a = fs.readFile(".gitignore");
  a.then((e) => {
    console.log(e.toString());
  });
  return (
    <div>
      <NavBar />I am a component
      {/* {count}.
      <button onClick={() => setcount(count + 1)}>Click me</button> */}
    </div>
  );
}
