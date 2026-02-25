import React, { useState } from "react";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = () => {

    if (task.trim() === "") return;

    const updatedTasks = [...tasks, task].sort((a, b) =>
      a.localeCompare(b)
    );

    setTasks(updatedTasks);
    setTask(""); // clear input
  };

  // Delete task
  const deleteTask = (index) => {

    const filteredTasks = tasks.filter((_, i) => i !== index);
    setTasks(filteredTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h2>Todo List</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}> Add </button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => deleteTask(index)}> Delete </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;