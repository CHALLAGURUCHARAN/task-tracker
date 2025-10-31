import React, { useState } from "react";

const TaskItem = ({ task, onTaskUpdate }) => {
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);

  const updateTask = async () => {
    const response = await fetch(`http://localhost:3000/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, priority }),
    });

    if (response.ok) {
      alert("Task updated successfully!");
      onTaskUpdate(); // Refresh list
    } else {
      alert("Failed to update task.");
    }
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Due Date: {task.due_date}</p>
      <p>Status: {task.status}</p>

      <label>Update Status: </label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <label> Update Priority: </label>
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={updateTask} style={{ marginLeft: "10px" }}>
        Update
      </button>
    </div>
  );
};

export default TaskItem;