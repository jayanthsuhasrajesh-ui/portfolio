import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <div className="idx">05 &middot; certifications</div>
        <h2 className="section-title">Certifications & verifications</h2>
        <div className="certs-grid">
          {certifications.map((c) => (
            <div key={c.name} className="card cert-card">
              <div className="badge2" />
              <h3>{c.name}</h3>
              <div className="issuer">{c.platform}</div>
              <div className="stack-row" style={{ marginTop: "10px", marginBottom: "12px" }}>
                {c.skills.map((s) => (
                  <span key={s} className="stack-tag" style={{ fontSize: "10px" }}>
                    {s}
                  </span>
                ))}
              </div>
              {c.link && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: "12px",
                    color: "var(--amber)",
                    fontFamily: "Fira Code",
                    display: "inline-block",
                    marginTop: "6px",
                  }}
                >
                  view_certificate &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
