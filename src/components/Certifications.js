import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>
      <div className="cert-grid">
        {certifications.map((c) => (
          <div key={c.name} className="card cert-card">
            <h3>{c.name}</h3>
            <p className="muted">{c.platform}</p>
            <div className="tags" style={{ margin: "0.5rem 0" }}>
              {c.skills.map((s) => <span key={s} className="tag">{s}</span>)}
            </div>
            <a href={c.link} target="_blank" rel="noreferrer" className="btn btn-sm">View Certificate</a>
          </div>
        ))}
      </div>
    </section>
  );
}
