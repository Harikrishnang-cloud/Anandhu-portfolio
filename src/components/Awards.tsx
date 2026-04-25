import React from "react";

const Awards = () => {
  return (
    <section id="awards" style={{ background: "var(--surface)" }}>
      <div className="container">
        <div className="section-label">Recognition</div>
        <h2 className="section-title">Awards</h2>
        <div className="award-banner" style={bannerStyle}>
          <div style={iconBigStyle}>⭐</div>
          <div className="award-content">
            <div className="award-title" style={titleStyle}>Shining Star <span style={{ color: "var(--accent)" }}>— UST</span></div>
            <div style={descStyle}>
              Recognized <strong>8 times</strong> (2022–2025) for technical leadership, high HSD-ES closure rates, and delivering high-quality results under tight deadlines. Also recognized for mentoring junior engineers and fostering cross-team knowledge sharing.
            </div>
            <div style={yearsStyle}>
              {["2022", "2023", "2024", "2025"].map((year, i) => (
                <span key={i} className="year-badge" style={yearBadgeStyle}>{year}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const bannerStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, rgba(37,99,235,0.06) 0%, rgba(59,130,246,0.03) 100%)",
  border: "1px solid rgba(37,99,235,0.15)",
  borderRadius: "16px",
  padding: "2.5rem",
  display: "flex",
  alignItems: "center",
  gap: "2rem",
  flexWrap: "wrap",
};

const iconBigStyle: React.CSSProperties = {
  fontSize: "3.5rem",
};

const titleStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  fontWeight: 800,
  color: "var(--heading)",
  marginBottom: "0.5rem",
};

const descStyle: React.CSSProperties = {
  color: "var(--muted)",
  fontSize: "0.95rem",
  maxWidth: "600px",
};

const yearsStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  marginTop: "1rem",
};

const yearBadgeStyle: React.CSSProperties = {
  background: "rgba(37,99,235,0.08)",
  border: "1px solid rgba(37,99,235,0.2)",
  borderRadius: "5px",
  padding: "0.2rem 0.6rem",
  fontSize: "0.78rem",
  color: "var(--accent)",
  fontWeight: 500,
};

export default Awards;
