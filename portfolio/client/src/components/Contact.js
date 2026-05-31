// client/src/components/Contact.js
import React, { useState } from "react";
import "./Contact.css";

const contactLinks = [
  { icon: "✉️", label: "Email",    value: "2300032079cseh1@gmail.com", href: "mailto:2300032079cseh1@gmail.com" },
  { icon: "💼", label: "LinkedIn", value: "poojithasree2",             href: "https://linkedin.com/in/poojithasree2" },
  { icon: "⌨️", label: "GitHub",   value: "poojithasree2",             href: "https://github.com/poojithasree2" },
  { icon: "📱", label: "Phone",    value: "+91 8374566905",            href: "tel:+918374566905" },
];

export default function Contact() {
  const [form,    setForm]    = useState({ name: "", email: "", message: "" });
  const [status,  setStatus]  = useState(null); // "sending" | "ok" | "error"

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="section-label light reveal" style={{ justifyContent: "center" }}>Connect</div>
      <h2 className="section-title light reveal delay-1">Let's Build Something</h2>
      <p className="contact-sub reveal delay-2">
        Open to internships, collaborations, and exciting opportunities
      </p>

      {/* Contact links */}
      <div className="contact-links reveal delay-2">
        {contactLinks.map((l) => (
          <a className="contact-link" href={l.href} key={l.label} target="_blank" rel="noopener noreferrer">
            <span className="link-icon">{l.icon}</span>
            <span className="link-label">{l.label}</span>
            <span className="link-value">{l.value}</span>
          </a>
        ))}
      </div>

      {/* Contact form */}
      <form className="contact-form reveal delay-3" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name" name="name" type="text"
              placeholder="Jane Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input
              id="email" name="email" type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message" name="message" rows={5}
            placeholder="Tell me about your project or opportunity…"
            value={form.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-send" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Message →"}
        </button>

        {status === "ok"    && <p className="form-status ok">Message sent! I'll be in touch soon.</p>}
        {status === "error" && <p className="form-status err">Something went wrong. Please try email directly.</p>}
      </form>
    </section>
  );
}
