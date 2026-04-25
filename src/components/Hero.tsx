"use client";

import React, { useState, useEffect, useRef } from "react";

const Hero = () => {
  const [photo, setPhoto] = useState<string>("/AA.png");
  const statsRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState({ stat1: 0, stat2: 0, stat3: 0, stat4: 0 });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animateCounters();
          setAnimated(true);
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [animated]);

  const animateCounters = () => {
    const targets = { stat1: 550, stat2: 4, stat3: 8, stat4: 6 };
    const duration = 1800;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        stat1: Math.floor(progress * targets.stat1),
        stat2: Math.floor(progress * targets.stat2),
        stat3: Math.floor(progress * targets.stat3),
        stat4: Math.floor(progress * targets.stat4),
      });

      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setPhoto(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="hero" className="hero-section" style={heroSectionStyle}>
      <div style={glowStyle}></div>
      <div style={glow2Style}></div>
      <div className="container">
        <div className="hero-layout">
          <div className="hero-content">
            <div className="hero-badge" style={badgeStyle}>
              <span style={dotStyle}></span>
               Looking for new opportunities
            </div>
            <h1 style={titleStyle}>
              Anandhu A<br />
              <span style={{ opacity: 0.6 }}>Graphics QA</span><br />
              <span style={{ opacity: 0.6 }}>& Validation Engineer</span>
            </h1>
            <p style={subStyle}>
              4+ years validating, triaging, and debugging graphics drivers across Intel iGPU & dGPU platforms. Resolved 550+ issues across display, gaming, media, and system domains.
            </p>
            <div className="hero-tags">
              {["🎮 Game QA", "🖥️ Display Validation", "🔬 Graphics Debug", "DirectX 11/12", "Vulkan", "WinDbg", "TDR / BSOD"].map(tag => (
                <span key={tag} className="tag" style={tagStyle}>{tag}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a href="https://github.com/" target="_blank" className="btn-outline" style={outlineBtnStyle} suppressHydrationWarning>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/anandhu-a-942911204/" target="_blank" className="btn-primary" style={primaryBtnStyle} suppressHydrationWarning>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                LinkedIn
              </a>
              <a href="https://leetcode.com/" target="_blank" className="btn-outline" style={outlineBtnStyle} suppressHydrationWarning>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.332-4.363c.467-.467 1.112-.662 1.824-.662.712 0 1.357.195 1.823.662l2.697 2.606c.514.515 1.311.497 1.8-.038.49-.535.454-1.362-.053-1.87l-2.697-2.607c-.947-.947-2.277-1.425-3.564-1.425-1.287 0-2.617.478-3.564 1.425l-4.332 4.363c-.947.947-1.425 2.235-1.425 3.522s.478 2.575 1.425 3.522l4.332 4.363c.947.947 2.277 1.425 3.564 1.425s2.617-.478 3.564-1.425l2.697-2.607c.507-.508.543-1.335.053-1.87-.489-.535-1.286-.553-1.8-.038zm3.425-9.35l-4.108-4.108c-.467-.467-1.112-.662-1.824-.662-.712 0-1.357.195-1.824.662L8.27 8.163c-.515.515-1.311.497-1.8-.038-.49-.535-.454-1.362.053-1.87l3.492-3.492c.947-.947 2.277-1.425 3.564-1.425s2.617.478 3.564 1.425l4.108 4.108c.507.508.543 1.335.053 1.87-.489.535-1.286.553-1.8.038z"/></svg>
                LeetCode
              </a>
            </div>
            <div ref={statsRef} className="hero-stats">
              <div className="stat-item">
                <div style={statNumStyle}>{counts.stat1}<span>+</span></div>
                <div style={statLabelStyle}>Issues Resolved</div>
              </div>
              <div className="stat-item">
                <div style={statNumStyle}>{counts.stat2}<span>+</span></div>
                <div style={statLabelStyle}>Years Experience</div>
              </div>
              <div className="stat-item">
                <div style={statNumStyle}>{counts.stat3}<span>x</span></div>
                <div style={statLabelStyle}>Shining Star Awards</div>
              </div>
              <div className="stat-item">
                <div style={statNumStyle}>{counts.stat4}<span>+</span></div>
                <div style={statLabelStyle}>OEM Partners</div>
              </div>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="hero-photo-ring"></div>
            <div 
              className="hero-photo-container" 
              onClick={() => document.getElementById('photoUpload')?.click()}
            >
              <img src={photo} alt="Anandhu A" style={imgStyle} />
              <div className="photo-overlay" style={overlayStyle}>
                <svg width="20" height="20" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <span style={{ fontSize: "0.75rem", color: "var(--accent)", fontWeight: 600 }}>Change Photo</span>
              </div>
            </div>
            <input 
              type="file" 
              id="photoUpload" 
              accept="image/*" 
              style={{ display: "none" }} 
              onChange={handlePhotoUpload} 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const heroSectionStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  padding: "5rem 0 8rem",
  position: "relative",
  overflow: "hidden",
};

const glowStyle: React.CSSProperties = {
  position: "absolute",
  width: "600px",
  height: "600px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
  top: "-100px",
  right: "-100px",
  pointerEvents: "none",
};

const glow2Style: React.CSSProperties = {
  position: "absolute",
  width: "400px",
  height: "400px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)",
  bottom: "0",
  left: "200px",
  pointerEvents: "none",
};

const layoutStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr auto",
  gap: "4rem",
  alignItems: "center",
};

const contentStyle: React.CSSProperties = {
  animation: "fadeUp 0.7s ease both",
};

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  background: "rgba(79,158,255,0.1)",
  border: "1px solid rgba(79,158,255,0.2)",
  borderRadius: "99px",
  padding: "0.3rem 0.9rem",
  fontSize: "0.8rem",
  color: "var(--accent)",
  fontWeight: 500,
  marginBottom: "1.5rem",
};

const dotStyle: React.CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  background: "var(--green)",
  animation: "pulse 2s infinite",
};

const titleStyle: React.CSSProperties = {
  fontSize: "clamp(2.6rem, 6vw, 4.2rem)",
  fontWeight: 800,
  color: "var(--heading)",
  lineHeight: 1.08,
  letterSpacing: "-1.5px",
};

const subStyle: React.CSSProperties = {
  fontSize: "1.1rem",
  color: "var(--muted)",
  maxWidth: "560px",
  margin: "1.4rem 0 2.2rem",
};

const tagsStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.6rem",
  marginBottom: "2.5rem",
};

const tagStyle: React.CSSProperties = {
  background: "var(--surface2)",
  border: "1px solid var(--border)",
  borderRadius: "6px",
  padding: "0.3rem 0.75rem",
  fontSize: "0.8rem",
  color: "var(--text)",
  fontWeight: 400,
};

const actionsStyle: React.CSSProperties = {
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
};

const primaryBtnStyle: React.CSSProperties = {
  background: "var(--accent)",
  color: "#fff",
  padding: "0.75rem 1.8rem",
  borderRadius: "8px",
  fontSize: "0.95rem",
  fontWeight: 500,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  transition: "all 0.2s",
};

const outlineBtnStyle: React.CSSProperties = {
  border: "1px solid var(--border)",
  color: "var(--text)",
  padding: "0.75rem 1.8rem",
  borderRadius: "8px",
  fontSize: "0.95rem",
  fontWeight: 500,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  transition: "all 0.2s",
};

const statsStyle: React.CSSProperties = {
  display: "flex",
  gap: "2.5rem",
  flexWrap: "wrap",
  marginTop: "3.5rem",
  paddingTop: "2rem",
  borderTop: "1px solid var(--border)",
};

const statNumStyle: React.CSSProperties = {
  fontSize: "2rem",
  fontWeight: 800,
  color: "var(--heading)",
  lineHeight: 1,
};

const statLabelStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  color: "var(--muted)",
  marginTop: "0.2rem",
};

const photoWrapStyle: React.CSSProperties = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const photoRingStyle: React.CSSProperties = {
  position: "absolute",
  width: "360px",
  height: "360px",
  borderRadius: "50%",
  border: "2px dashed rgba(37,99,235,0.25)",
  animation: "spin 18s linear infinite",
};

const photoStyle: React.CSSProperties = {
  width: "320px",
  height: "320px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)",
  border: "3px solid #e2e8f0",
  boxShadow: "0 8px 32px rgba(37,99,235,0.1), 0 2px 8px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  overflow: "hidden",
  position: "relative",
  transition: "all 0.2s",
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "50%",
  position: "absolute",
  inset: 0,
};

const overlayStyle: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(37,99,235,0.12)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  transition: "opacity 0.2s",
  gap: "0.4rem",
};

export default Hero;
