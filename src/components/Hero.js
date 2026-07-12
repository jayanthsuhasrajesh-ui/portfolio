import { useState, useEffect } from "react";
import { profile } from "../data";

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
    else { setDeleting(false); setRoleIndex((i) => (i + 1) % roles.length); }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="about" className="hero section">
      <div className="hero-content">
        {profile.photo
          ? <img src={profile.photo} alt={profile.name} className="hero-avatar" />
          : <div className="hero-avatar">{profile.name.charAt(0)}</div>}
        <h1>{profile.name}</h1>
        <p className="hero-typing">
          <span>{displayed}</span><span className="cursor">|</span>
        </p>
        <p className="hero-sub">{profile.branch} &bull; {profile.college}</p>
        <p className="hero-sub">{profile.year} &bull; CGPA: {profile.cgpa}</p>
        <div className="hero-tags">
          {profile.interests.map((i) => <span key={i} className="tag">{i}</span>)}
        </div>
        <p className="hero-summary">{profile.summary}</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#contact" className="btn">Get In Touch</a>
          <a href={profile.resumeLink} download className="btn btn-outline">Download CV</a>
        </div>
      </div>
    </section>
  );
}
