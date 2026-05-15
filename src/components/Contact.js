import { useState } from "react";
import { profile } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact" className="section alt-bg">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <div className="contact-info card">
          <h3>Get In Touch</h3>
          <p>📧 <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p>📍 {profile.location}</p>
          {profile.phone && <p>📞 {profile.phone}</p>}
          <p>🔗 <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
          <p>💻 <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
        </div>
        <div className="card">
          {sent ? (
            <p className="highlight" style={{ textAlign: "center", padding: "2rem" }}>
              ✅ Message sent! I'll get back to you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
              <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
              <textarea name="message" placeholder="Your Message" rows={5} value={form.message} onChange={handleChange} required />
              <button type="submit" className="btn">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
