import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="idx">02 &middot; skills</div>
        <h2 className="section-title">Technical & soft skills</h2>
        <div className="skills-grid">
          <div>
            <h3 className="col-label" style={{ marginBottom: "16px" }}>
              technical skills
            </h3>
            {skills.technical.map((s) => (
              <div key={s.category} className="card skill-group" style={{ marginBottom: "16px", padding: "20px" }}>
                <p className="skill-cat" style={{ color: "var(--amber)", fontSize: "13px", fontWeight: "600", marginBottom: "10px", fontFamily: "Fira Code" }}>
                  {s.category}
                </p>
                <div className="chip-row">
                  {s.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="col-label" style={{ marginBottom: "16px" }}>
              soft skills
            </h3>
            <div className="card skill-group" style={{ padding: "20px" }}>
              <p className="skill-cat" style={{ color: "var(--sky)", fontSize: "13px", fontWeight: "600", marginBottom: "10px", fontFamily: "Fira Code" }}>
                Interpersonal & Professional
              </p>
              <div className="chip-row">
                {skills.soft.map((s) => (
                  <span key={s} className="chip" style={{ color: "var(--amber)", borderColor: "rgba(255,184,77,0.25)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
