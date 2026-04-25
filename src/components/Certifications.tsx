"use client";

import React, { useEffect, useRef } from "react";

const Certifications = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll(".cert-card");
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  const data = [
    { type: "udemy", icon: "🎓", name: "Linux Command Line Basics", meta: "Udemy · Sep 2025" },
    { type: "nvidia", icon: "🎓", name: "DGX Cloud Curriculum, Compute Technical Curriculum 2024", meta: "NVIDIA · Jan 2024" },
    { type: "nvidia", icon: "🎓", name: "DGX AI Compute Systems Installation & Technical Curriculum", meta: "NVIDIA · Jan 2024" },
    { type: "intel", icon: "🎓", name: "ISPA AI Supplemental Course", meta: "Intel · Jan 2024" },
  ];

  return (
    <section id="certifications" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div className="section-label">Credentials</div>
        <h2 className="section-title">Certifications</h2>
        <p className="section-desc">Continuous learning through industry-recognized programs from NVIDIA, Intel, and Udemy.</p>
        
        <div style={gridStyle}>
          {data.map((cert, i) => (
            <div key={i} className="cert-card" style={cardStyle}>
              <div style={getIconStyle(cert.type)}>{cert.icon}</div>
              <div>
                <div style={nameStyle}>{cert.name}</div>
                <div style={metaStyle}>{cert.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .cert-card {
          opacity: 0;
          transform: translateY(15px);
          transition: opacity 0.5s, transform 0.5s, border-color 0.2s;
        }
        .cert-card.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .cert-card:hover {
          border-color: rgba(37,99,235,0.3);
        }
      `}</style>
    </section>
  );
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "1rem",
};

const cardStyle: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  padding: "1.25rem",
  display: "flex",
  gap: "1rem",
  alignItems: "flex-start",
};

const getIconStyle = (type: string): React.CSSProperties => {
  const base: React.CSSProperties = {
    width: "38px",
    height: "38px",
    borderRadius: "8px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.1rem",
  };
  
  if (type === "nvidia") return { ...base, background: "rgba(118,185,0,0.1)", border: "1px solid rgba(118,185,0,0.2)" };
  if (type === "intel") return { ...base, background: "rgba(0,113,197,0.12)", border: "1px solid rgba(0,113,197,0.2)" };
  return { ...base, background: "rgba(161,70,255,0.08)", border: "1px solid rgba(161,70,255,0.18)" };
};

const nameStyle: React.CSSProperties = {
  fontSize: "0.88rem",
  fontWeight: 600,
  color: "var(--heading)",
  marginBottom: "0.2rem",
  lineHeight: "1.4",
};

const metaStyle: React.CSSProperties = {
  fontSize: "0.78rem",
  color: "var(--muted)",
};

export default Certifications;
