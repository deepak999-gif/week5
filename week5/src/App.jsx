import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        status: "todo",
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status: newStatus } : t
      )
    );
  };

  return (
    <div className="container">
      <h1>Kanban Task Board</h1>

      <div className="inputArea">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="board">
        {["todo", "progress", "done"].map((column) => (
          <div className="column" key={column}>
            <h2>
              {column === "todo"
                ? "To Do"
                : column === "progress"
                ? "In Progress"
                : "Done"}
            </h2>

            {tasks
              .filter((t) => t.status === column)
              .map((t) => (
                <div className="card" key={t.id}>
                  <p>{t.text}</p>

                  <button onClick={() => deleteTask(t.id)}>
                    Delete
                  </button>

                  {column === "todo" && (
                    <button
                      onClick={() =>
                        moveTask(t.id, "progress")
                      }
                    >
                      →
                    </button>
                  )}

                  {column === "progress" && (
                    <>
                      <button
                        onClick={() =>
                          moveTask(t.id, "todo")
                        }
                      >
                        ←
                      </button>

                      <button
                        onClick={() =>
                          moveTask(t.id, "done")
                        }
                      >
                        →
                      </button>
                    </>
                  )}

                  {column === "done" && (
                    <button
                      onClick={() =>
                        moveTask(t.id, "progress")
                      }
                    >
                      ←
                    </button>
                  )}
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;