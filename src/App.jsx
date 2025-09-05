import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import AddProjectForm from "./components/AddProjectForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ProjectList from "./components/ProjectList.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

const initialProjects = [
  { id: 1, title: "Project 1", description: "Description of the project" },
  { id: 2, title: "Project 2", description: "Description of the project" },
  { id: 3, title: "Project 3", description: "Description of the project" },
];

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");

  function addProject({ title, description }) {
    const newProject = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    };
    if (!newProject.title) return; // guard: require a title
    setProjects(prev => [newProject, ...prev]);
  }

  function removeProject(id) {
    setProjects(prev => prev.filter(p => p.id !== id));
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [projects, query]);

  return (
    <div className="container">
      <Header />

      <section className="card form">
        <h2>Add Project</h2>
        <AddProjectForm onAdd={addProject} />
      </section>

      <section className="card">
        <div className="search">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <div className="list">
          <ProjectList projects={filtered} onRemove={removeProject} />
        </div>
      </section>

      <Footer />
    </div>
  );
}