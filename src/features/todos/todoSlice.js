import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: [],
};

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.list.push({ id: Date.now(), text: action.payload });
        },
        deleteTodo: (state, action) => {
            state.list = state.list.filter((todo) => todo.id !== action.payload);
        },
        editTodo: (state, action) => {
            const { id, newText } = action.payload;
            const todo = state.list.find((t) => t.id === id);
            if(todo) todo.text = newText;
        },
    },
});
export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;


