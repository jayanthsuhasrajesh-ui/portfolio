import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section alt-bg">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        <div>
          <h3>Technical Skills</h3>
          {skills.technical.map((s) => (
            <div key={s.category} className="skill-group">
              <p className="skill-cat">{s.category}</p>
              <div className="tags">
                {s.items.map((item) => <span key={item} className="tag">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div>
          <h3>Soft Skills</h3>
          <div className="tags" style={{ marginTop: "0.5rem" }}>
            {skills.soft.map((s) => <span key={s} className="tag soft-tag">{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
