// Import necessary hooks and functions from React and Redux
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, updateTodo } from "../features/todoSlice.js";
import { useState } from "react";

function Todos() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");

  const handleUpdate = (id) => {
    if (typeof newText === "string" && newText.trim() !== "") {
      dispatch(updateTodo({ id, text: newText }));
      setEditingId(null);
      setNewText("");
    }
  };

  return (
    <div className="flex justify-center mt-8 w-full">
      <ul className="space-y-4 w-full max-w-2xl">
        {Array.isArray(todos) &&
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center p-5 rounded-xl shadow-md
                         bg-gradient-to-r from-blue-50 via-white to-blue-100
                         border border-blue-200 hover:shadow-lg transition"
            >
              {editingId === todo.id ? (
                <input
                  type="text"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  className="border border-blue-300 p-2 rounded-lg text-lg flex-1 mr-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              ) : (
                <span className="text-lg text-gray-800 font-medium">{todo.text}</span>
              )}

              <div className="space-x-4 flex-shrink-0">
                {editingId === todo.id ? (
                  <button
                    onClick={() => handleUpdate(todo.id)}
                    className="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(todo.id);
                      setNewText(todo.text || "");
                    }}
                    className="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default Todos;
