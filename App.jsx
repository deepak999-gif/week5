import { useState } from "react";
import "./App.css";
import Column from "./components/Column";

export default function App() {

  const [task, setTask] = useState("");

  const [todo, setTodo] = useState([]);
  const [progress, setProgress] = useState([]);
  const [done, setDone] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;

    setTodo([
      ...todo,
      {
        id: Date.now(),
        text: task
      }
    ]);

    setTask("");
  };

  const deleteTask = (id, column) => {

    if (column === "todo")
      setTodo(todo.filter(t => t.id !== id));

    if (column === "progress")
      setProgress(progress.filter(t => t.id !== id));

    if (column === "done")
      setDone(done.filter(t => t.id !== id));

  };

  const moveTask = (task, from, to) => {

    deleteTask(task.id, from);

    if (to === "todo")
      setTodo(prev => [...prev, task]);

    if (to === "progress")
      setProgress(prev => [...prev, task]);

    if (to === "done")
      setDone(prev => [...prev, task]);
  };

  return (

    <div className="container">

      <h1>Kanban Board</h1>

      <div className="input-area">

        <input
          value={task}
          onChange={(e)=>setTask(e.target.value)}
          placeholder="Enter Task"
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      <div className="board">

        <Column
          title="To Do"
          tasks={todo}
          column="todo"
          deleteTask={deleteTask}
          moveTask={moveTask}
        />

        <Column
          title="In Progress"
          tasks={progress}
          column="progress"
          deleteTask={deleteTask}
          moveTask={moveTask}
        />

        <Column
          title="Done"
          tasks={done}
          column="done"
          deleteTask={deleteTask}
          moveTask={moveTask}
        />

      </div>

    </div>

  );

}