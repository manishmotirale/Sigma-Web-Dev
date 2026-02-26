import React1, { useEffect } from "react";

const Navbar = ({ color }) => {
  // Case 1: Run on every render
  useEffect(() => {
    alert("Hey I will run on every Render");
  });

  // Case 2: Run only on first render
  useEffect(() => {
    alert("Hey Welcome To My App. This is the first render");
  }, []);

  // Case 3: Run only when certain values change
  useEffect(() => {
    alert("Hey I am running beacause color was changed");
  }, [color]);

  // Example of cleanup function
  useEffect(() => {
    alert("Hey Welcome To My App. This is the first rende of app jsx");
    return () => {
      alert("component was unmounted")
    }
  }, []);

  return <div>I am Navbar {color} color hehehe....</div>;
};

export default Navbar;
