import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  // const [name, setname] = useState("Manish")
  const [form, setForm] = useState({  });

  const handleClick = () => {
    alert("Hey I am Clicked");
  };

  const handleMouseOver = () => {
    alert("Hey I am Mouse Over");
  };

  const handleChange = (e) => {
    setForm(e.target.value)
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form)
    // alert('Hey I am Chnaged')
  };

  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click me...</button>
      </div>

      {/* <div className="red" onMouseOver={handleMouseOver}>
        I am a Red Div
      </div> */}

      {/* <input type="text" value={name} onChange={handleChange} /> */}
      <input
        type="text"
        name="email"
        value={form.email ? form.email : ""}
        onChange={handleChange}
      />
      <input
        type="text"
        name="phone"
        value={form.phone ? form.phone : ""}
        onChange={handleChange}
      />
    </>
  );
}

export default App;
