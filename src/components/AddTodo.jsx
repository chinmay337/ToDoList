import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    dispatch(addTodo({ text: input }));
    setInput("");
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={addTodoHandler}
        className="flex items-center gap-3 bg-white shadow-lg rounded-2xl px-6 py-4 w-[500px]"
      >
        <input
          type="text"
          className="flex-1 border border-gray-300 p-3 rounded-xl text-lg text-gray-800 
                     focus:outline-none focus:ring-2 focus:ring-blue-400
                     bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 placeholder-gray-500"
          placeholder="Enter a todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="submit"
          disabled={!input.trim()}
          className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold text-lg 
                     hover:bg-blue-600 transition disabled:opacity-75
                     disabled:cursor-not-allowed"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
