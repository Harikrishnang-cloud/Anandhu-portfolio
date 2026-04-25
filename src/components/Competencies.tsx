"use client";

import React, { useEffect, useRef } from "react";

const Competencies = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll(".comp-card");
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  const data = [
    { icon: "🧪", title: "Product Validation & QA", desc: "Test planning, feature validation, validation matrices, test coverage analysis, functional / regression / system / exploratory testing, acceptance criteria & sign-off." },
    { icon: "🔍", title: "Triage & Debug", desc: "Repro steps creation, log/trace analysis, regression/progression identification, defect isolation, severity/priority assessment, cross-component impact analysis, and root cause analysis (RCA)." },
    { icon: "🎮", title: "Graphics Workloads", desc: "Display, Media, Gaming, 3D benchmarks, Performance (FPS, smoothness, stability), MPO, HDCP, HDR, HWDRM, TDR/BSOD investigation, and app/game compatibility testing." },
    { icon: "🛠️", title: "Debug Tools Mastery", desc: "WinDbg, WPA, GPUView, WPT, HSD-ES, Display analyzers, Git; Intel legacy & latest platforms across iGPU & dGPU configurations." },
    { icon: "📊", title: "Performance Analysis", desc: "Games, 3D benchmarks, content creation apps, AI workloads — profiling, stability analysis, and performance triage with telemetry-driven insights." },
    { icon: "🤝", title: "Cross-Team Collaboration", desc: "Technical POC for the debug team; led issue coordination across 5+ global engineering sites, knowledge sharing, and mentoring junior engineers." },
  ];

  return (
    <section id="competencies" style={{ background: "var(--surface)" }}>
      <div className="container">
        <div className="section-label">Expertise</div>
        <h2 className="section-title">Core Competencies</h2>
        <p className="section-desc">A comprehensive skill set built through years of real-world graphics driver validation and debugging.</p>
        
        <div style={gridStyle}>
          {data.map((item, i) => (
            <div key={i} className="comp-card" style={cardStyle}>
              <div style={iconStyle}>{item.icon}</div>
              <div className="comp-title" style={titleStyle}>{item.title}</div>
              <p style={descStyle}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .comp-card {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s, transform 0.5s, border-color 0.2s, box-shadow 0.2s;
        }
        .comp-card.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .comp-card:hover {
          border-color: rgba(37,99,235,0.3);
          box-shadow: 0 8px 32px rgba(37,99,235,0.08);
        }
      `}</style>
    </section>
  );
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "1.25rem",
};

const cardStyle: React.CSSProperties = {
  background: "var(--bg)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  padding: "1.5rem",
};

const iconStyle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "8px",
  background: "rgba(37,99,235,0.08)",
  border: "1px solid rgba(37,99,235,0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "1rem",
  fontSize: "1.1rem",
};

const titleStyle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 700,
  color: "var(--heading)",
  marginBottom: "0.5rem",
};

const descStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  color: "var(--muted)",
  lineHeight: "1.65",
};

export default Competencies;
