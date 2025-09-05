import ProjectCard from "./ProjectCard.jsx";

export default function ProjectList({ projects, onRemove }) {
  if (!projects.length) {
    return <p className="empty">No projects match your search.</p>;
  }

  return (
    <ul className="list">
      {projects.map(p => (
        <li key={p.id}>
          <ProjectCard project={p} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}