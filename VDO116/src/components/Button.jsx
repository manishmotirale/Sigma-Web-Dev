import React, { useContext } from "react";
import Component1 from "./Component1";
import { couunterContext } from "../contexts/context";

const Button = () => {
  const value = useContext(couunterContext);
  return (
    <div>
      <button onClick={() => value.setCount((count) => count + 1)}>
        <span>
          <Component1 />
        </span>
        I am a Button
      </button>
    </div>
  );
};

export default Button;
