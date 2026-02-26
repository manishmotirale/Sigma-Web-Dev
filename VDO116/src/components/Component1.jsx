import React, { useContext } from "react";
import { couunterContext } from "../contexts/context";

const Component1 = () => {
  const value = useContext(couunterContext);
  return <div>{value.count}</div>;
};

export default Component1;
