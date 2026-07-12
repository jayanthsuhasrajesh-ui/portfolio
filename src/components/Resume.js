import { profile, experience, coursework, languages } from "../data";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <h2 className="section-title">Resume / CV</h2>
      <div className="resume-grid">
        <div className="card">
          <h3>Education</h3>
          <div style={{ marginBottom: "1rem" }}>
            <p><strong>{profile.college}</strong></p>
            <p className="muted">B.Tech, {profile.branch} &bull; {profile.year}</p>
            <p className="highlight">CGPA: {profile.cgpa} (through 4th Semester)</p>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <p><strong>Sri Vijay Vidyalaya Matric Higher Secondary School</strong></p>
            <p className="muted">Class XII &bull; Jul 2022 – Apr 2024 &bull; Hosur, Tamil Nadu</p>
          </div>
          <h4 style={{ marginTop: "1rem" }}>Relevant Coursework</h4>
          <ul className="plain-list">
            {coursework.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <h4 style={{ marginTop: "1rem" }}>Languages</h4>
          <ul className="plain-list">
            {languages.map((l) => <li key={l.lang}>{l.lang} — {l.level}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>Internship</h3>
          {experience.map((e) => (
            <div key={e.company}>
              <p><strong>{e.role}</strong> @ {e.company}</p>
              <p className="muted">{e.duration}</p>
              <p>{e.work}</p>
              <p className="highlight">{e.achievement}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <a href={profile.resumeLink} download className="btn">
          ⬇ Download Resume (DOCX)
        </a>
      </div>
    </section>
  );
}
