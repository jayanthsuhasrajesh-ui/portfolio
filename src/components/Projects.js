import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.title} className="card project-card">
            <h3>{p.title}</h3>
            <p className="muted"><strong>Problem:</strong> {p.problem}</p>
            <p>{p.outcome}</p>
            <div className="tags" style={{ margin: "0.75rem 0" }}>
              {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <div className="features">
              <strong>Features:</strong>
              <ul className="plain-list">
                {p.features.map((f) => <li key={f}>• {f}</li>)}
              </ul>
            </div>
            <p className="muted" style={{ marginTop: "0.5rem" }}><strong>My Role:</strong> {p.contribution}</p>
            <div className="project-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-sm">GitHub</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">Live Demo</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
