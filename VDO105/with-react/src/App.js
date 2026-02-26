import logo from "./logo.svg";
import { useState } from "react";
import "./App.css";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";

function App() {
  const [value, setValue] = useState(0);
  return (
    <div className="App">
      <NavBar logoText="CodeWithManish" />
      <div className="value">{value}</div>
      <button
        onClick={() => {
          setValue(value + 1);
        }}
      >
        {" "}
        Click Me
      </button>
      <Footer />
    </div>
  );
}

export default App;
