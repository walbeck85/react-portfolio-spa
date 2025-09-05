import { useState } from "react";
import "../styles/AddProjectForm.css"; // 👈 create this file

export default function AddProjectForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAdd({ title, description });
    setTitle("");
    setDescription("");
  }

  return (
    <form className="add-project-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Project Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <button type="submit" className="add-btn">
        Add Project
      </button>
    </form>
  );
}