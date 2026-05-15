import { achievements } from "../data";

export default function Achievements() {
  return (
    <section id="achievements" className="section alt-bg">
      <h2 className="section-title">Achievements & Activities</h2>
      <div className="achieve-grid">
        {achievements.map((a) => (
          <div key={a.title} className="card achieve-card">
            <h3>🏅 {a.title}</h3>
            <p>{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
