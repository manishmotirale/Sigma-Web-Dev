import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  const saveToS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = (e) => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    const t = todos.filter((i) => i.id === id);
    if (t.length > 0) {
      setTodo(t[0].todo);
    }
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToS();
  };

  const handleDelete = (e, id) => {
    // const confirmDelete = window.confirm("Do you want to delete this todo?");
    // if (!confirmDelete) return;

    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToS();
  };

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToS();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let idx = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[idx].isCompleted = !newTodos[idx].isCompleted;
    setTodos(newTodos);
    saveToS();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto bg-violet-200 my-5 rounded-xl p-5 min-h-[80vh] w-full sm:w-3/4 md:w-2/3 lg:w-1/2">
        <h1 className="font-bold text-center text-3xl">
          iTask - Manage your Todos at one place
        </h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input
            onChange={handleChange}
            value={todo}
            className="bg-white w-full rounded-full px-5 py-2"
            type="text"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className="bg-violet-800 disabled:bg-violet-700 hover:bg-violet-950 hover:cursor-pointer text-sm font-bold p-2 py-2 rounded-xl text-white mx-6"
          >
            Save
          </button>
        </div>
        <input
          className="my-4"
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
        />
        Show Finished
        <h2 className="text-xl font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && (
            <div className="m-3"> No todos to display</div>
          )}
          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex w-full sm:w-3/4 lg:w-1/2 my-3 justify-between flex-wrap"
                >
                  <div className="flex gap-5">
                    <input
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      name={item.id}
                      id=""
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.todo}
                    </div>
                  </div>
                  <div className="button flex h-full">
                    <button
                      onClick={(e) => {
                        handleEdit(e, item.id);
                      }}
                      className="bg-violet-800 hover:bg-violet-950 hover:cursor-pointer text-sm font-bold p-2 py-1 rounded-xl text-white mx-6"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, item.id);
                      }}
                      className="bg-violet-800 hover:bg-violet-950 hover:cursor-pointer text-sm font-bold p-2 py-1 rounded-xl text-white mx-6"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
