import React, { useState } from "react";

interface Item {
  id: number;
  text: string;
  completed: boolean;
}

export const ToDoList: React.FC = () => {
  const [todos, setTodos] = useState<Item[]>([
    { id: 1, text: "item 1", completed: false },
    { id: 2, text: "item 2", completed: false },
    { id: 3, text: "item 3", completed: false },
  ]);

  const [input, setInput] = useState<string>("");

  const handleToggle = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleClick = () => {
    if (!input.trim()) return;
    const newTodo: Item = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInput("");
  };

  const handleDelete = (id: number) => {
  setTodos(todos.filter(todo => todo.id !== id));
};


  return (
    <div className="main-container">
      <h1>ToDo List</h1>
      <ul>
        {todos.map((todo) => (
          <li
  key={todo.id}
  style={{
    textDecoration: todo.completed ? "line-through" : "none",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "250px",
  }}
>
  <span onClick={() => handleToggle(todo.id)}>
    {todo.text}
  </span>
  <button
    onClick={() => handleDelete(todo.id)}
    style={{
      marginLeft: "10px",
      backgroundColor: "red",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    }}
  >
    Delete
  </button>
</li>

        ))}
      </ul>
      <input
        type="text"
        placeholder="Add todo item"
        value={input}
        onChange={(e) => setInput(e.currentTarget.value)}
      />
      <button onClick={handleClick}>Add</button>
    </div>
  );
};
