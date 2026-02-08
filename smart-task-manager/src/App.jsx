import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // ✅ Load tasks from localStorage on first render
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tasks"));
      if (saved && Array.isArray(saved)) {
        setTasks(saved);
      }
    } catch (e) {
      console.log("No saved tasks");
    }
  }, []);

  // ✅ Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ Add Task
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTask("");
  };

  // ✅ Toggle Complete
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  // ✅ Delete
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Mark task as wrongly marked done (set done = false)
  const markWrongDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: false } : t)),
    );
  };

  // ✅ Filter logic
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  return (
    <div className="container">
      <h1>Smart Task Manager</h1>

      {/* Input */}
      <div className="inputRow">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>

        <button onClick={() => setFilter("completed")}>Completed</button>

        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* Task List */}
      <ul>
        {filteredTasks.length === 0 && <p>No tasks here 👀</p>}

        {filteredTasks.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <span>{t.text}</span>

            <div className="actions">
              <button onClick={() => toggleTask(t.id)}>
                {t.done ? "Undo" : "Done"}
              </button>
              <button onClick={() => deleteTask(t.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
