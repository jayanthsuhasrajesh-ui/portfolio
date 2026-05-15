import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section alt-bg">
      <h2 className="section-title">Internship Experience</h2>
      <div className="timeline">
        {experience.map((e) => (
          <div key={e.company} className="card timeline-card">
            <div className="timeline-header">
              <div>
                <h3>{e.role}</h3>
                <p className="company">{e.company}</p>
              </div>
              <span className="duration-badge">{e.duration}</span>
            </div>
            <p>{e.work}</p>
            <div className="tags" style={{ margin: "0.5rem 0" }}>
              {e.tech.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <p className="highlight">🏆 {e.achievement}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
