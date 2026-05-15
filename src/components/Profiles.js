import { profiles } from "../data";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const iconMap = {
  GitHub: <FaGithub size={36} />,
  LinkedIn: <FaLinkedin size={36} />,
  LeetCode: <SiLeetcode size={36} />,
};

export default function Profiles() {
  return (
    <section id="profiles" className="section">
      <h2 className="section-title">GitHub & Coding Profiles</h2>
      <div className="profiles-grid">
        {profiles.map((p) => (
          <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="profile-card card">
            <div className="profile-icon">{iconMap[p.name] || <FaCode size={36} />}</div>
            <h3>{p.name}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
