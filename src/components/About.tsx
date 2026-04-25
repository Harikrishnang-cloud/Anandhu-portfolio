import React from "react";

const About = () => {
  return (
    <section id="about" style={{ background: "var(--surface)" }}>
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <div className="section-label">About Me</div>
            <h2 className="section-title">Who I Am</h2>
            <p style={pStyle}>I&apos;m a Product Validation and Graphics QA professional with over 4 years of experience validating, triaging, and debugging graphics driver features across Intel integrated (iGPU) and discrete (dGPU) platforms.</p>
            <p style={pStyle}>Adept at issue reproduction, log analysis, regression detection, root-cause isolation, and collaborating across global engineering teams to drive timely fixes.</p>
            <p style={pStyle}>My work spans display/media feature validation, game testing, benchmark validation, performance & stability testing, and quality sign-off workflows with hands-on experience in DirectX 11/12, Vulkan, OpenGL/OpenCL workloads.</p>
            <div style={contactListStyle}>
              <div style={contactItemStyle}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,12 2,6" /></svg>
                ajimonanandhu1999@gmail.com
              </div>
              <div style={contactItemStyle}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                +91 9847634883
              </div>
              <div style={contactItemStyle}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                India (Open to Remote & Relocation)
              </div>
            </div>
          </div>
          <div className="about-skills">
            <SkillGroup title="Debug Tools" skills={["WinDbg", "WPA", "GPUView", "WPT", "HSD-ES", "PIX", "LCS", "CapframeX", "Git"]} highlights={["WinDbg", "WPA", "GPUView"]} />
            <SkillGroup title="Graphics & Compute APIs" skills={["DirectX 12", "DirectX 11", "Vulkan", "OpenGL", "OpenCL"]} highlights={["DirectX 12", "DirectX 11", "Vulkan"]} />
            <SkillGroup title="QA Domains" skills={["Display (DP, HDMI, Type-C)", "Media / DRM", "Gaming", "3D Benchmarks", "TDR / BSOD", "MPO / HDR", "HDCP / HWDRM"]} />
            <SkillGroup title="Languages & OS" skills={["Windows", "Linux", "C / C++", "Python"]} />
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillGroup = ({ title, skills, highlights = [] }: { title: string, skills: string[], highlights?: string[] }) => (
  <div style={{ marginBottom: "1.8rem" }}>
    <div className="skill-group-title" style={skillGroupTitleStyle}>{title}</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {skills.map(skill => (
        <span key={skill} className={highlights.includes(skill) ? "chip highlight" : "chip"} style={getChipStyle(highlights.includes(skill))}>
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "4rem",
  alignItems: "start",
};

const pStyle: React.CSSProperties = {
  color: "var(--muted)",
  marginBottom: "1rem",
  fontSize: "0.97rem",
};

const contactListStyle: React.CSSProperties = {
  marginTop: "2rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
};

const contactItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  fontSize: "0.9rem",
  color: "var(--text)",
};

const skillGroupTitleStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  fontWeight: 700,
  color: "var(--heading)",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: "0.75rem",
};

const getChipStyle = (highlight: boolean): React.CSSProperties => ({
  background: highlight ? "rgba(37,99,235,0.06)" : "var(--surface2)",
  border: highlight ? "1px solid rgba(37,99,235,0.3)" : "1px solid var(--border)",
  borderRadius: "5px",
  padding: "0.25rem 0.65rem",
  fontSize: "0.8rem",
  color: highlight ? "var(--accent)" : "var(--text)",
  transition: "all 0.2s",
  cursor: "default",
});

export default About;
