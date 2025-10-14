import { useState, useEffect } from "react";
import "./App.css";
import { defaultTasks } from "./static/data";
import { task } from "./types/types";
import { StatusTypes } from "./types/types";

function App() {
  const [tasks, setTasks] = useState<task[]>(JSON.parse(localStorage.getItem("tasks") as string) || defaultTasks);
  const [newTask, setNewTask] = useState<string>("");

  const handleNewTaskValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTask(e.target.value);
  };

  const addNewTask = () => {
    setTasks([
      ...tasks,
      {
        id: tasks.length + 1,
        content: newTask,
        status: StatusTypes.Planned,
      },
    ]);
    setNewTask("aaaddd");
  };

  const handleChange = (idToUpdate: number, statusToUpdate: StatusTypes) => {
    setTasks(
      tasks.map(({ id, content, status }) =>
        id === idToUpdate ? { id, content, status: statusToUpdate } : { id, content, status }
      )
    );
  };
  const handleDelete = (id: number) => {
    setTasks(tasks.filter((t: task) => t.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="App">
      {tasks.map((t: task) => {
        return (
          <div key={t.id} className="container">
            {t.content}: {t.status}{" "}
            <button className="btn" onClick={() => handleChange(t.id, StatusTypes.Done)}>
              {StatusTypes.Done}
            </button>
            <button className="btn" onClick={() => handleChange(t.id, StatusTypes.InProgress)}>
              {StatusTypes.InProgress}
            </button>
            <button className="btn" onClick={() => handleChange(t.id, StatusTypes.Planned)}>
              {StatusTypes.Planned}
            </button>
            <button className="btn" onClick={() => handleDelete(t.id)}>
              Usuń
            </button>
          </div>
        );
      })}
      <input type="text" name="task" value={newTask} onChange={(e) => handleNewTaskValue(e)} />
      <button onClick={addNewTask} disabled={!newTask}>
        Dodaj
      </button>
    </div>
  );
}

export default App;
