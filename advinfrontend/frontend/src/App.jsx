import React, { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    const res = await getTasks();
    setTasks(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleCreate = async (task) => {
    await createTask(task);
    fetchTasks();
  };

  const handleEdit = (task) => setEditingTask(task);

  const handleUpdate = async (id, updatedTask) => {
    await updateTask(id, updatedTask);
    setEditingTask(null);
    fetchTasks();
  };

  const handleCancelEdit = () => setEditingTask(null);

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleToggleStatus = async (task) => {
    await updateTask(task._id, { ...task, status: task.status === "Completed" ? "Pending" : "Completed" });
    fetchTasks();
  };

  // Filtering & search
  const filtered = tasks
    .filter((t) => (filter === "All" ? true : t.status === filter))
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description || "").toLowerCase().includes(search.toLowerCase())
    );

  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto" }}>
      <h1>Task Manager</h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span>Pending: {pendingCount}</span>
          <span style={{ marginLeft: "15px" }}>Completed: {completedCount}</span>
        </div>
        <div>
          <input
            type="text"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginRight: "8px" }}
          />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <button style={{ marginLeft: "8px" }} onClick={fetchTasks}>Refresh</button>
        </div>
      </div>
      <TaskForm
        onCreate={handleCreate}
        editingTask={editingTask}
        onUpdate={handleUpdate}
        onCancelEdit={handleCancelEdit}
      />
      {loading ? <div>Loading...</div> :
        <TaskList
          tasks={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />}
    </div>
  );
}
