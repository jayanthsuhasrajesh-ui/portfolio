import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaShareAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [emailError, setEmailError] = useState("");

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
  };

  const handleEmailChange = (e) => {
    setForm({ ...form, email: e.target.value });
    if (emailError) {
      setEmailError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      setEmailError("Please enter your email address.");
      return;
    }

    if (!isValidEmail(form.email)) {
      setEmailError("Please enter a valid email address (e.g., user123@domain.com).");
      return;
    }

    setEmailError("");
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
    <section id="contact">
      <div className="wrap">
        <div className="idx">07 &middot; contact</div>
        <h2 className="section-title">Let's build something</h2>
        <div className="contact-grid">
          <div className="contact-info card">
            <div className="contact-info-item">
              <div className="ic">
                <FaEnvelope size={18} />
              </div>
              <div>
                <div className="lbl">email</div>
                <div className="val">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              </div>
            </div>
            {profile.phone && (
              <div className="contact-info-item">
                <div className="ic">
                  <FaPhoneAlt size={16} />
                </div>
                <div>
                  <div className="lbl">phone</div>
                  <div className="val">{profile.phone}</div>
                </div>
              </div>
            )}
            <div className="contact-info-item">
              <div className="ic">
                <FaMapMarkerAlt size={18} />
              </div>
              <div>
                <div className="lbl">location</div>
                <div className="val">{profile.location}</div>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="ic">
                <FaShareAlt size={16} />
              </div>
              <div>
                <div className="lbl">socials</div>
                <div className="val" style={{ display: "flex", gap: "14px", marginTop: "4px" }}>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: "var(--amber)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <FaLinkedin size={16} /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: "var(--amber)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <FaGithub size={16} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="card contact-form">
            {status === "success" ? (
              <p style={{ color: "var(--amber)", textAlign: "center", padding: "2rem", fontFamily: "Fira Code" }}>
                Message sent successfully! I'll get back to you soon.
              </p>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label>your_name</label>
                  <input
                    name="from_name"
                    type="text"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>your_email</label>
                  <input
                    name="from_email"
                    type="email"
                    placeholder="name@email.com"
                    value={form.email}
                    onChange={handleEmailChange}
                    required
                  />
                  {emailError && (
                    <p style={{ color: "#ff6b6b", fontSize: "0.8rem", marginTop: "4px", fontFamily: "Fira Code" }}>
                      &cross; {emailError}
                    </p>
                  )}
                </div>
                <div className="form-field">
                  <label>message</label>
                  <textarea
                    name="message"
                    placeholder="What would you like to talk about?"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>

                {status === "error" && (
                  <p style={{ color: "#ff6b6b", fontSize: "0.85rem", marginBottom: "12px", fontFamily: "Fira Code" }}>
                    &cross; Something went wrong. Please email directly.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary send-btn"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send message \u2192"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
