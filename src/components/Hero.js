import { useState, useEffect } from "react";
import { profile, projects, experience } from "../data";

const roles = ["Full-Stack Developer", "Spring Boot & React", "Java Developer", "DSA Enthusiast"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length)
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    else if (!deleting && displayed.length === current.length)
      timeout = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && displayed.length > 0)
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="about" className="hero">
      <div className="wrap">
        <div className="hero-inner">
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1.5rem" }}>
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="hero-avatar" />
            ) : (
              <div className="hero-avatar">{profile.name.charAt(0)}</div>
            )}
            <div>
              <span className="badge">{"// open to software engineering roles"}</span>
              <p className="hero-sub" style={{ marginTop: "4px" }}>
                {profile.branch} &bull; {profile.college}
              </p>
              <p className="hero-sub">
                {profile.year} &bull; <strong style={{ color: "var(--amber)" }}>CGPA: {profile.cgpa}</strong>
              </p>
            </div>
          </div>

          <h1>
            Engineering software <br />
            like it's built to <span className="accent">last</span>
          </h1>

          <p className="hero-typing">
            <span>{displayed}</span>
            <span className="cursor">|</span>
          </p>

          <p className="lead">{profile.summary}</p>

          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">
              View projects &rarr;
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
            <a href={profile.cvLink || profile.resumeLink} download className="btn btn-secondary">
              Download CV &darr;
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="num">
                <span>{projects.length}</span>+
              </div>
              <div className="label">projects_shipped</div>
            </div>
            <div className="stat">
              <div className="num">
                <span>{experience.length}</span>
              </div>
              <div className="label">internships</div>
            </div>
            <div className="stat">
              <div className="num">
                <span>500</span>+
              </div>
              <div className="label">leetcode</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
