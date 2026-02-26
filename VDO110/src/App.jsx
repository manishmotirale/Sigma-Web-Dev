import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [showBtn, setshowBtn] = useState(false);
  const [todos, settodos] = useState([
    {
      title: "Hey",
      desc: "I am good todo",
    },
    {
      title: "Hey Another",
      desc: "I am too good todo",
    },
    {
      title: "Hey another one",
      desc: "I am best good todo",
    },
  ]);
  const Todo = ({ todo }) => {
    return (
      <>
      </>
    );
  };
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {showBtn ? (
        <button>showBtn is true...</button>
      ) : (
        <button>showBtn is false...</button>
      )}
      {/* {showBtn && <button>showBtn is true...</button>} */}

      {todos.map(todo => {
        // return <Todo key={todo.title} todo={todo} />;
        return <div key={todo.title} className="tooo">
        <div className="todo">{todo.title}</div>
        <div className="todo">{todo.desc}</div>
      </div>
      })}

      <div className="card">
        <button onClick={() => setshowBtn(!showBtn)}>Toggle showBtn</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
