import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="idx">03 &middot; projects</div>
        <h2 className="section-title">Featured projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="card project-card">
              <div className="project-thumb">
                <span className="mono">{"// "}{p.date || "Full-Stack System"}</span>
              </div>
              <h3>{p.title}</h3>
              <p>
                <strong style={{ color: "var(--text)" }}>Problem:</strong> {p.problem}
              </p>
              <p>{p.outcome}</p>
              <div className="stack-row">
                {p.tech.map((t) => (
                  <span key={t} className="stack-tag">
                    {t}
                  </span>
                ))}
              </div>
              {p.features && (
                <div style={{ fontSize: "13px", color: "var(--text-2)" }}>
                  <strong style={{ color: "var(--amber)", fontSize: "12px", fontFamily: "Fira Code" }}>
                    key_features:
                  </strong>
                  <ul style={{ paddingLeft: "16px", marginTop: "6px", listStyleType: "square" }}>
                    {p.features.map((f) => (
                      <li key={f} style={{ marginBottom: "4px" }}>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="project-links">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
