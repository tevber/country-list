"use client";
import { useState } from "react";

const Page = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  function addtodo() {
    if (inputValue !== "") {
      setTodos([...todos, { task: inputValue, id: Date.now() }]);
      setInputValue("");
    }
  }

  function deletetodo(todoid) {
    const vodo = todos.filter((todo) => todo.id !== todoid);
    setTodos(vodo);
  }

  return (
    <div>
      <div>
        <input
          placeholder="write here"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
        />
        <button className="text-green-600" onClick={addtodo}>
          add
        </button>
        {todos.map((todo, index) => {
          return (
            <div key={index} className="flex flex-row gap-4">
              <div>{todo.task} </div>
              <button
                className=" text-red-700"
                onClick={() => deletetodo(todo.id)}
              >
                delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
