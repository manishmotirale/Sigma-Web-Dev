"use client";
import React from "react";

const About = () => {
  return (
    <div>
      <div className="container">
        <h1>This is About me </h1>
        <h1>I am good boy </h1>

        {/* style jsx is used for component level styling it makes css scoped to this component only (local css) */}
        {/* if we add tag global then it will be applied globally (global css) */}
        <style jsx global>{` if 
          .container {
            color: blue;
            background-color: yellow;
          }
        `}</style>
      </div>
        
        <div className="container">
            I am another div
        </div>

    </div>
  );
};

export default About;
