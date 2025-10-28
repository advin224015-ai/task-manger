import React from "react";

export default function TaskList({ tasks, onEdit, onDelete, onToggleStatus }) {
  if (tasks.length === 0) return <div>No tasks found.</div>;
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task._id}>
            <td>{task.title}</td>
            <td>{task.description}</td>
            <td>
              <button onClick={() => onToggleStatus(task)}>
                {task.status === "Completed" ? "✅" : "⏳"}
              </button>
              {task.status}
            </td>
            <td>
              <button onClick={() => onEdit(task)}>Edit</button>
              <button onClick={() => {
                if (window.confirm("Delete this task?")) onDelete(task._id);
              }}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
