import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer style={footerSectionStyle}>
      <div className="container">
        <div className="footer-grid">
          <div style={brandColStyle}>
            <div style={logoStyle}>
              ANANDHU<span style={{ color: "var(--accent)" }}> A</span>
            </div>
            <p style={taglineStyle}>
              Graphics QA & Validation Engineer specialized in Intel graphics ecosystem, display stability, and performance triage.
            </p>
            <div style={socialLinksStyle}>
              <SocialIcon href="https://github.com/" icon="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              <SocialIcon href="https://www.linkedin.com/in/anandhu-a-942911204/" icon="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              <SocialIcon href="https://leetcode.com/" icon="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.332-4.363c.467-.467 1.112-.662 1.824-.662.712 0 1.357.195 1.823.662l2.697 2.606c.514.515 1.311.497 1.8-.038.49-.535.454-1.362-.053-1.87l-2.697-2.607c-.947-.947-2.277-1.425-3.564-1.425-1.287 0-2.617.478-3.564 1.425l-4.332 4.363c-.947.947-1.425 2.235-1.425 3.522s.478 2.575 1.425 3.522l4.332 4.363c.947.947 2.277 1.425 3.564 1.425s2.617-.478 3.564-1.425l2.697-2.607c.507-.508.543-1.335.053-1.87-.489-.535-1.286-.553-1.8-.038zm3.425-9.35l-4.108-4.108c-.467-.467-1.112-.662-1.824-.662-.712 0-1.357.195-1.824.662L8.27 8.163c-.515.515-1.311.497-1.8-.038-.49-.535-.454-1.362.053-1.87l3.492-3.492c.947-.947 2.277-1.425 3.564-1.425s2.617.478 3.564 1.425l4.108 4.108c.507.508.543 1.335.053 1.87-.489.535-1.286.553-1.8.038z" />
            </div>
          </div>
        </div>

        <div style={bottomStyle}>
          <div style={copyStyle}>© 2026 Anandhu A. Built with Next.js & TypeScript.</div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ href, icon }: { href: string, icon: string }) => (
  <a href={href} target="_blank" style={socialIconStyle} suppressHydrationWarning>
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d={icon} /></svg>
  </a>
);

const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <li style={liStyle}>
    <Link href={href} style={linkStyle}>{children}</Link>
  </li>
);

const footerSectionStyle: React.CSSProperties = {
  background: "var(--surface)",
  borderTop: "1px solid var(--border)",
  padding: "2rem 0 2.5rem",
};

const footerGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr",
  gap: "4rem",
  marginBottom: "4rem",
};

const brandColStyle: React.CSSProperties = {
  maxWidth: "400px",
};

const logoStyle: React.CSSProperties = {
  fontWeight: 800,
  fontSize: "1.4rem",
  color: "var(--heading)",
  marginBottom: "1.2rem",
  letterSpacing: "-0.5px",
};

const taglineStyle: React.CSSProperties = {
  color: "var(--muted)",
  fontSize: "0.95rem",
  lineHeight: "1.6",
  marginBottom: "1.5rem",
};

const socialLinksStyle: React.CSSProperties = {
  display: "flex",
  gap: "0.75rem",
};

const socialIconStyle: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "8px",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--text)",
  transition: "all 0.2s",
};

const linkColStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const colTitleStyle: React.CSSProperties = {
  fontSize: "0.85rem",
  fontWeight: 700,
  color: "var(--heading)",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginBottom: "1.5rem",
};

const ulStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
};

const liStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "var(--muted)",
  marginBottom: "0.85rem",
};

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "inherit",
  transition: "color 0.2s",
};

const bottomStyle: React.CSSProperties = {
  paddingTop: "2rem",
  borderTop: "1px solid var(--border)",
  textAlign: "center",
};

const copyStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  color: "var(--muted)",
};

export default Footer;
