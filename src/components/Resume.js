import { profile, coursework, languages } from "../data";

export default function Resume() {
  return (
    <section id="resume">
      <div className="wrap">
        <div className="idx">01 &middot; resume</div>
        <h2 className="section-title">Education & background</h2>
        <div className="resume-col">
          <div className="card" style={{ padding: "28px" }}>
            <div className="col-label">education</div>
            <div className="timeline-item">
              <div className="period">Sep 2024 &mdash; Jun 2028</div>
              <h3>B.Tech, {profile.branch}</h3>
              <div className="org">{profile.college}</div>
              <p>CGPA: {profile.cgpa} (through 4th Semester)</p>
            </div>
            <div className="timeline-item">
              <div className="period">Jul 2022 &mdash; Apr 2024</div>
              <h3>Higher Secondary (Class XII)</h3>
              <div className="org">Sri Vijay Vidyalaya Matric Higher Secondary School</div>
              <p>Hosur, Tamil Nadu</p>
            </div>
          </div>

          <div className="card" style={{ padding: "28px" }}>
            <div className="col-label">relevant coursework & languages</div>
            <h4 style={{ color: "var(--text)", fontSize: "14px", marginBottom: "12px" }}>
              Core Subjects
            </h4>
            <div className="chip-row" style={{ marginBottom: "24px" }}>
              {coursework.map((c) => (
                <span key={c} className="chip">
                  {c}
                </span>
              ))}
            </div>

            <h4 style={{ color: "var(--text)", fontSize: "14px", marginBottom: "12px" }}>
              Languages Spoken
            </h4>
            <div className="chip-row">
              {languages.map((l) => (
                <span key={l.lang} className="chip" style={{ color: "var(--amber)", borderColor: "rgba(255,184,77,0.25)" }}>
                  {l.lang} &mdash; {l.level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
