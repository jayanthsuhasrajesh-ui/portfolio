import { profiles, achievements } from "../data";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const iconMap = {
  GitHub: <FaGithub size={24} color="var(--amber)" />,
  LinkedIn: <FaLinkedin size={24} color="var(--amber)" />,
  LeetCode: <SiLeetcode size={24} color="var(--amber)" />,
};

export default function Profiles() {
  return (
    <section id="profiles">
      <div className="wrap">
        <div className="idx">06 &middot; profiles</div>
        <h2 className="section-title">Coding profiles & stats</h2>
        <div className="profiles-grid">
          {profiles.map((p) => (
            <div key={p.name} className="card profile-card">
              <div className="icon">{iconMap[p.name] || <FaCode size={24} color="var(--amber)" />}</div>
              <h3>{p.name}</h3>
              <div className="handle">@{p.name.toLowerCase()}</div>
              <div className="metric">{p.stat}</div>
              <a className="visit" href={p.url} target="_blank" rel="noreferrer">
                Visit profile
              </a>
            </div>
          ))}
        </div>

        {achievements && achievements.length > 0 && (
          <div className="card" style={{ marginTop: "24px", padding: "24px" }}>
            <div className="col-label" style={{ marginBottom: "8px" }}>
              problem solving stats
            </div>
            {achievements.map((a) => (
              <div key={a.title}>
                <h4 style={{ color: "var(--amber)", fontSize: "15px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <SiLeetcode color="var(--amber)" size={18} /> {a.title}
                </h4>
                <p style={{ color: "var(--text-2)", fontSize: "14px", marginTop: "4px" }}>
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
