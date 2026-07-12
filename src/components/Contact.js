import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data";

const SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef();
  const [form, setForm]       = useState({ name: "", email: "", message: "" });
  const [status, setStatus]   = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY })
      .then(() => {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="section alt-bg">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">

        {/* ── Contact Info ── */}
        <div className="contact-info card">
          <h3>Get In Touch</h3>
          <p>📧 <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p>📍 {profile.location}</p>
          {profile.phone && <p>📞 {profile.phone}</p>}
          <p>🔗 <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
          <p>💻 <a href={profile.github}   target="_blank" rel="noreferrer">GitHub</a></p>
        </div>

        {/* ── Contact Form ── */}
        <div className="card">
          {status === "success" ? (
            <p className="highlight" style={{ textAlign: "center", padding: "2rem" }}>
              ✅ Message sent! I'll get back to you soon.
            </p>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <input
                name="from_name"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                name="from_email"
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />

              {status === "error" && (
                <p style={{ color: "#ff6b6b", fontSize: "0.9rem" }}>
                  ❌ Something went wrong. Please try again or email me directly.
                </p>
              )}

              <button type="submit" className="btn" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
