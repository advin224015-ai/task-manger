import React, { useState, useEffect } from "react";

const initialState = { title: "", description: "" };

export default function TaskForm({ onCreate, editingTask, onUpdate, onCancelEdit }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    setForm(editingTask ? { title: editingTask.title, description: editingTask.description } : initialState);
  }, [editingTask]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim() === "") return;
    if (editingTask) onUpdate(editingTask._id, form);
    else onCreate(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
        style={{ flex: 1 }}
      />
      <input
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
        style={{ flex: 2 }}
      />
      <button type="submit">{editingTask ? "Update" : "Add Task"}</button>
      {editingTask && <button type="button" onClick={onCancelEdit}>Cancel</button>}
    </form>
  );
}
