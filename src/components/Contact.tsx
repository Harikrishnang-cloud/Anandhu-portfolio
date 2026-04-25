"use client";

import React, { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in your name, email, and message.");
      return;
    }
    // Simulate success
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <section id="contact" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p style={infoPStyle}>I&apos;m open to full-time roles, contract positions, and consulting opportunities in graphics QA, validation, and debug engineering. Feel free to reach out!</p>
            <div style={linksWrapStyle}>
              <ContactLink icon="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" label="ajimonanandhu1999@gmail.com" href="mailto:ajimonanandhu1999@gmail.com" />
              <ContactLink icon="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" label="+91 9847634883" href="tel:+919847634883" />
              <ContactLink
                icon="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                label="GitHub - anandhu-ajimon"
                href="https://github.com/"
              />
              <ContactLink
                icon="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                label="LinkedIn - Anandhu A"
                href="https://www.linkedin.com/in/anandhu-a-942911204/"
              />
              <ContactLink
                icon="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.332-4.363c.467-.467 1.112-.662 1.824-.662.712 0 1.357.195 1.823.662l2.697 2.606c.514.515 1.311.497 1.8-.038.49-.535.454-1.362-.053-1.87l-2.697-2.607c-.947-.947-2.277-1.425-3.564-1.425-1.287 0-2.617.478-3.564 1.425l-4.332 4.363c-.947.947-1.425 2.235-1.425 3.522s.478 2.575 1.425 3.522l4.332 4.363c.947.947 2.277 1.425 3.564 1.425s2.617-.478 3.564-1.425l2.697-2.607c.507-.508.543-1.335.053-1.87-.489-.535-1.286-.553-1.8-.038zm3.425-9.35l-4.108-4.108c-.467-.467-1.112-.662-1.824-.662-.712 0-1.357.195-1.824.662L8.27 8.163c-.515.515-1.311.497-1.8-.038-.49-.535-.454-1.362.053-1.87l3.492-3.492c.947-.947 2.277-1.425 3.564-1.425s2.617.478 3.564 1.425l4.108 4.108c.507.508.543 1.335.053 1.87-.489.535-1.286.553-1.8.038z"
                label="LeetCode - ajimonanandhu1999"
                href="https://leetcode.com/"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Your Name</label>
              <input style={inputStyle} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="My name" suppressHydrationWarning />
            </div>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Email Address</label>
              <input style={inputStyle} type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="myemail@gmail.com" suppressHydrationWarning />
            </div>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Subject</label>
              <input style={inputStyle} value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Job Opportunity" suppressHydrationWarning />
            </div>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Message</label>
              <textarea style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me more..." suppressHydrationWarning />
            </div>
            <button type="submit" className="form-submit" style={submitBtnStyle} suppressHydrationWarning>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
              Send Message
            </button>
            {status === "success" && (
              <div style={successStyle}>✅ Message sent! I&apos;ll get back to you soon.</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const ContactLink = ({ icon, label, href }: { icon: string, label: string, href: string }) => (
  <a href={href} style={linkStyle} suppressHydrationWarning>
    <div style={linkIconStyle}>
      <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
        <path d={icon} />
        {icon.includes("22 16.92") && <polyline points="22,6 12,12 2,6" />}
      </svg>
    </div>
    {label}
  </a>
);

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "4rem",
  alignItems: "start",
};

const infoPStyle: React.CSSProperties = {
  color: "var(--muted)",
  marginBottom: "1.5rem",
  fontSize: "0.97rem",
};

const linksWrapStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  marginTop: "1.5rem",
};

const linkStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  padding: "1rem 1.25rem",
  textDecoration: "none",
  color: "var(--text)",
  fontSize: "0.9rem",
  transition: "all 0.2s",
};

const linkIconStyle: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "8px",
  background: "rgba(37,99,235,0.08)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const formGroupStyle: React.CSSProperties = {
  marginBottom: "1.2rem",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.82rem",
  fontWeight: 500,
  color: "var(--text)",
  marginBottom: "0.4rem",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  padding: "0.75rem 1rem",
  color: "var(--text)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "all 0.2s",
};

const submitBtnStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--accent)",
  color: "#fff",
  border: "none",
  padding: "0.85rem",
  borderRadius: "8px",
  fontSize: "0.95rem",
  fontWeight: 500,
  cursor: "pointer",
  transition: "all 0.2s",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
};

const successStyle: React.CSSProperties = {
  background: "rgba(22,163,74,0.08)",
  border: "1px solid rgba(22,163,74,0.25)",
  borderRadius: "8px",
  padding: "1rem",
  color: "var(--green)",
  fontSize: "0.9rem",
  textAlign: "center",
  marginTop: "1rem",
};

export default Contact;
