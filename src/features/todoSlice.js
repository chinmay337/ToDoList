import { createSlice } from '@reduxjs/toolkit';
import { act } from 'react';

const initialState = {
  todos:[{
   id : 1,
   text : "Hello World",
  },],
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id : Date.now(),
        // content: action.payload.content
        text: action.payload.text,
      };

      state.todos.push(todo);
    },
    deleteTodo: (state, action) => {
     state.todos=state.todos.filter((todo)=>todo.id !== action.payload);
    },

    updateTodo: (state, action) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id);
      if(todo) {
        todo.text = action.payload.text;
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addTodo, deleteTodo, updateTodo } = todoSlice.actions;

export default todoSlice.reducer;