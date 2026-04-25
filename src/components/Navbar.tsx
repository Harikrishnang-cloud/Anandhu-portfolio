"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "experience", "competencies", "certifications", "contact"];
      let current = "";
      sections.forEach((s) => {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 100) {
          current = s;
        }
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav style={navStyle}>
      <div className="nav-logo" style={logoStyle}>
        ANANDHU<span style={{ color: "var(--accent)" }}> A</span>
      </div>
      <ul className="nav-links" style={linksStyle}>
        {["Home", "About", "Experience", "Skills", "Certs", "Contact"].map((item) => {
          const id = item === "Home" ? "hero" : item === "Skills" ? "competencies" : item === "Certs" ? "certifications" : item.toLowerCase();
          return (
            <li key={item}>
              <Link
                href={`#${id}`}
                style={{
                  ...linkStyle,
                  color: active === id ? "var(--accent)" : "var(--muted)",
                }}
                suppressHydrationWarning
              >
                {item}
              </Link>
            </li>
          );
        })}
      </ul>
      <a href="/anandhu-resume.pdf" download="anandhu-resume.pdf" className="nav-cta" style={ctaStyle} suppressHydrationWarning>
        Download Resume
      </a>
    </nav>
  );
};

const navStyle: React.CSSProperties = {
  position: "fixed",
  top: 1,
  left: 0,
  right: 0,
  zIndex: 100,
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(16px)",
  borderBottom: "1px solid var(--border)",
  padding: "0 16rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  height: "80px",
};

const logoStyle: React.CSSProperties = {
  fontWeight: 800,
  fontSize: "1.2rem",
  color: "var(--heading)",
  letterSpacing: "-0.5px",
};

const linksStyle: React.CSSProperties = {
  display: "flex",
  gap: "2rem",
  listStyle: "none",
};

const linkStyle: React.CSSProperties = {
  fontSize: "0.875rem",
  fontWeight: 500,
  textDecoration: "none",
  transition: "color 0.2s",
  letterSpacing: "0.3px",
};

const ctaStyle: React.CSSProperties = {
  background: "var(--accent)",
  color: "#fff",
  border: "none",
  padding: "0.45rem 1.1rem",
  borderRadius: "6px",
  fontSize: "0.85rem",
  fontWeight: 500,
  cursor: "pointer",
  textDecoration: "none",
  transition: "background 0.2s, transform 0.15s",
};

export default Navbar;
