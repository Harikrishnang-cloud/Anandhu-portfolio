"use client";

import React, { useEffect, useRef } from "react";

const Experience = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.1 });

    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item) => observerRef.current?.observe(item));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="experience" style={{ background: "var(--bg)" }}>
      <div className="container">
        <div className="section-label">Work History</div>
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-desc">4+ years of hands-on graphics driver validation and debugging at UST, serving Intel&apos;s graphics engineering ecosystem.</p>
        
        <div className="timeline" style={timelineStyle}>
          <TimelineItem 
            period="Feb 2023 – Present · Bangalore, India"
            role="Graphics Software Debug Engineer"
            company="UST · Full-time"
            bullets={[
              "Part of the Windows graphics driver debug team; own the triage-to-fix pipeline for issues from OEMs and internal validation teams, focusing on display stability (HDR, MPO) and system-level failures (TDR, BSOD).",
              "Resolved 350+ graphics issues (display, gaming, audio, 3D benchmarks, performance) via structured log analysis and cross-team debugging.",
              "Performed deep telemetry & trace analysis using WinDbg, WPA, GPUView, stream logs, and display analyzers to isolate component ownership (driver vs. OS vs. app).",
              "Implemented defect lifecycle best practices improving time-to-triage and fix throughput; increased first-pass reproducibility.",
              "Collaborated with 5+ global engineering sites to drive root causes and fixes, validated mitigations, and tracked closures in HSD-ES."
            ]}
          />
          <TimelineItem 
            period="Oct 2021 – Jan 2023 · Bangalore, India"
            role="Graphics Software Triage Engineer"
            company="UST · Full-time"
            bullets={[
              "Led repro, triage, and advanced triage for iGFX & dGFX bugs from OEMs (Samsung, HP, Acer, Dell, Huawei, Lenovo, Asus) and internal teams across display, media, gaming, performance domains.",
              "Resolved 200+ issues across DirectX 11/12, OpenGL, OpenCL, Vulkan-based workloads; identified regressions/progressions and driver vs. OS vs. app attribution.",
              "Specialized in Performance, Display (DP, HDMI, Type-C), Netflix & DRM, Multimedia and HWDRM/SWDRM issues.",
              "Standardized triage templates to boost signal quality for downstream debug teams and accelerate root-cause analysis.",
              "Executed end-to-end triage across Display, Media, Audio, BIOS, and 3D Benchmarks; specialized in isolating complex TDR events and cross-component failures."
            ]}
          />
        </div>
      </div>
      <style jsx>{`
        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          opacity: 0;
          transform: translateX(-20px);
          transition: opacity 0.5s, transform 0.5s;
        }
        .timeline-item.visible {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  );
};

const TimelineItem = ({ period, role, company, bullets }: { period: string, role: string, company: string, bullets: string[] }) => (
  <div className="timeline-item">
    <div style={dotStyle}></div>
    <div style={periodStyle}>{period}</div>
    <div style={roleStyle}>{role}</div>
    <div style={companyStyle}>{company}</div>
    <div className="timeline-card" style={cardStyle}>
      <ul style={ulStyle}>
        {bullets.map((b, i) => (
          <li key={i} style={liStyle}>{b}</li>
        ))}
      </ul>
    </div>
  </div>
);

const timelineStyle: React.CSSProperties = {
  position: "relative",
  paddingLeft: "1.5rem",
  borderLeft: "2px solid var(--border)",
  marginLeft: "0.5rem",
};

const dotStyle: React.CSSProperties = {
  position: "absolute",
  left: "-2.05rem",
  top: "0.4rem",
  width: "12px",
  height: "12px",
  borderRadius: "50%",
  background: "var(--accent)",
  border: "2px solid var(--bg)",
  boxShadow: "0 0 0 3px rgba(37,99,235,0.15)",
};

const periodStyle: React.CSSProperties = {
  fontSize: "0.78rem",
  color: "var(--accent)",
  fontWeight: 500,
  letterSpacing: "0.5px",
  marginBottom: "0.4rem",
};

const roleStyle: React.CSSProperties = {
  fontSize: "1.2rem",
  fontWeight: 700,
  color: "var(--heading)",
  marginBottom: "0.1rem",
};

const companyStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "var(--muted)",
  marginBottom: "1rem",
};

const cardStyle: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  padding: "1.25rem 1.5rem",
  transition: "border-color 0.2s",
};

const ulStyle: React.CSSProperties = {
  paddingLeft: "1.1rem",
};

const liStyle: React.CSSProperties = {
  color: "var(--muted)",
  fontSize: "0.9rem",
  marginBottom: "0.6rem",
  lineHeight: "1.6",
};

export default Experience;
