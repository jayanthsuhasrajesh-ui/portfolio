import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="idx">04 &middot; internships</div>
        <h2 className="section-title">Internship experience</h2>
        {experience.map((e) => (
          <div key={e.company} className="card intern-card">
            <div className="intern-period">{e.duration}</div>
            <div>
              <h3>{e.role}</h3>
              <div className="org">@ {e.company}</div>
              <p style={{ fontSize: "14px", color: "var(--text-2)", marginBottom: "12px" }}>
                {e.work}
              </p>
              <ul>
                <li>{e.achievement}</li>
              </ul>
              <div className="stack-row" style={{ marginTop: "14px" }}>
                {e.tech.map((t) => (
                  <span key={t} className="stack-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
