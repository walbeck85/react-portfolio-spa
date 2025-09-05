export default function ProjectCard({ project, onRemove }) {
  const { id, title, description } = project;

  return (
    <article className="card">
      <button
        className="delete"
        aria-label={`Delete ${title}`}
        onClick={() => onRemove(id)}
        title="Delete project"
      >
        ×
      </button>

      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description || "No description provided."}</p>
    </article>
  );
}