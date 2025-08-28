import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo';
import Todos from './components/Todos';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-300 via-blue-500 to-blue-700 flex flex-col items-center py-10">
      <h1 className="text-5xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 drop-shadow-lg">
        MY TODO
      </h1>
      <AddTodo />
      <Todos />
    </div>
  );
}

export default App;
