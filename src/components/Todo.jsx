import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  markCompleteTodo,
  markIncompleteTodo,
  removeTodo,
} from "../Redux/Action/actions";

function App() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  const [todoText, setTodoText] = useState("");

  const saveTodo = (todoText) => {
    if (todoText.trim() !== "") {
      dispatch(addTodo(todoText.trim()));
      setTodoText("");
    }
  };

  return (
    <div className="w-screen h-screen bg-[#f4ede4] flex flex-col items-center justify-start px-4 py-10 overflow-x-hidden">
      <div className="w-full max-w-xl bg-[#f4ede4] rounded-3xl p-6 shadow-md">
        {/* Input */}
        <div className="flex items-center mb-6 bg-[#f4ede4] border border-gray-300 rounded-full overflow-hidden">
          <input
            type="text"
            value={todoText}
            placeholder="What do you need to do?"
            className="flex-grow px-5 py-3 text-gray-600 bg-[#f4ede4] focus:outline-none"
            onChange={(e) => setTodoText(e.target.value)}
          />
          <button
            className="bg-[#6cc3d5] text-white font-semibold px-6 py-3"
            onClick={() => saveTodo(todoText)}
          >
            ADD
          </button>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-2xl p-6">
          <ul className="space-y-4">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between border-b border-blue-200 pb-2"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xl cursor-pointer ${
                      todo.completed ? "text-orange-500" : "text-gray-600"
                    }`}
                    onClick={() =>
                      dispatch(
                        todo.completed
                          ? markIncompleteTodo(todo.id)
                          : markCompleteTodo(todo.id)
                      )
                    }
                  >
                    {todo.completed ? "✔️" : "⚪"}
                  </span>
                  <span
                    className={`${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
                <span
                  className="text-red-300 text-lg cursor-pointer"
                  onClick={() => dispatch(removeTodo(todo.id))}
                >
                  🗑️
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
