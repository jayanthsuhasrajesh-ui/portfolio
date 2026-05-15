import { profile, experience, coursework } from "../data";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <h2 className="section-title">Resume / CV</h2>
      <div className="resume-grid">
        <div className="card">
          <h3>Academic Info</h3>
          <p><strong>CGPA:</strong> {profile.cgpa}</p>
          <p><strong>College:</strong> {profile.college}</p>
          <p><strong>Branch:</strong> {profile.branch}</p>
          <p><strong>Year:</strong> {profile.year}</p>
          <h4 style={{ marginTop: "1rem" }}>Relevant Coursework</h4>
          <ul className="plain-list">
            {coursework.map((c) => <li key={c}>{c}</li>)}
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
          ⬇ Download Resume (PDF)
        </a>
      </div>
    </section>
  );
}
