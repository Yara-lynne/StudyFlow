import { useEffect, useState } from "react";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function TodoPage() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>(() => {
  const saved = localStorage.getItem("todos");

  return saved
    ? JSON.parse(saved)
    : [];
});

  // 自动保存
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      done: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  return (
    <div>
      <h1>📋 学习计划</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="添加学习任务..."
        />

        <button onClick={addTodo}>
          添加
        </button>
      </div>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            alignItems: "center",
          }}
        >
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() =>
              toggleTodo(todo.id)
            }
          />

          <span
            style={{
              textDecoration: todo.done
                ? "line-through"
                : "none",
            }}
          >
            {todo.text}
          </span>

          <button
            onClick={() =>
              deleteTodo(todo.id)
            }
          >
            删除
          </button>
        </div>
      ))}
    </div>
  );
}