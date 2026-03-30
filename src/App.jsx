import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [note, setNote] = useState("");
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Load
  useEffect(() => {
    setTasks(JSON.parse(localStorage.getItem("tasks")) || []);
    setNotes(JSON.parse(localStorage.getItem("notes")) || []);
  }, []);

  // Save
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (i) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };

  const deleteTask = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  const startEdit = (i) => {
    setEditIndex(i);
    setEditText(tasks[i].text);
  };

  const saveEdit = (i) => {
    const updated = [...tasks];
    updated[i].text = editText;
    setTasks(updated);
    setEditIndex(null);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.done;
    if (filter === "pending") return !t.done;
    return true;
  });

  const addNote = () => {
    if (!note.trim()) return;
    setNotes([...notes, note]);
    setNote("");
  };

  const deleteNote = (i) => {
    setNotes(notes.filter((_, index) => index !== i));
  };

  return (
    <div className="container">
      <h1>🚀 Todo + Notes App</h1>

      {/* FILTER */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* TODOS */}
      <div className="section">
        <h2>Todos</h2>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTask}>Add</button>

        <ul>
          {filteredTasks.map((t, i) => (
            <li key={i}>
              {editIndex === i ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(i)}>💾</button>
                </>
              ) : (
                <>
                  <span
                    onClick={() => toggleTask(i)}
                    style={{
                      textDecoration: t.done ? "line-through" : "none",
                      opacity: t.done ? 0.6 : 1,
                      cursor: "pointer",
                    }}
                  >
                    {t.text}
                  </span>
                  <div>
                    <button onClick={() => startEdit(i)}>✏️</button>
                    <button onClick={() => deleteTask(i)}>❌</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* NOTES */}
      <div className="section">
        <h2>Notes</h2>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write note..."
        />
        <button onClick={addNote}>Add Note</button>

        <ul>
          {notes.map((n, i) => (
            <li key={i}>
              {n}
              <button onClick={() => deleteNote(i)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;