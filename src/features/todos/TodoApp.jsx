import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, editTodo } from "./todoSlice";
import "./TodoApp.css";

function TodoApp() {
    const todos = useSelector((state) => state.todos.list);
    const dispatch = useDispatch();

    const [text, setText] = useState("");
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");

    const handleAdd = () => {
        if (text.trim()) {
            dispatch(addTodo(text));
            setText("");
        }
    };

    return (
        <div className="todo-container">
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <h2>📝 Redux Todo App</h2>

            <div>
                <input 
                  type="text"
                  placeholder="Enter a task"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button onClick={handleAdd}>Add</button>  
            </div>

            <ul style={{ marginTop: "1rem" }}>
                {todos.length === 0 && <p>No tasks yet.</p>}
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {editId === todo.id ? (
                            <>
                              <input
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                              />
                              <button 
                                onClick={() => {
                                    dispatch(editTodo({ id: todo.id, newText: editText }));
                                    setEditId(null);
                                }} 
                              >
                                Save
                            </button>   
                            </>
                        ) : (
                            <>
                              {todo.text}
                              <button onClick={() => dispatch(deleteTodo(todo.id))}>
                                Delete
                              </button>
                              <button
                                onClick={() => {
                                    setEditId(todo.id);
                                    setEditText(todo.text);
                                }}
                              >
                                Edit
                              </button>  
                            </>
                         )}
                    </li>
                ))}
            </ul>
        </div>
        </div>
    );
}
export default TodoApp;


