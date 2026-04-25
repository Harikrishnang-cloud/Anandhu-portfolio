"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [active, setActive] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);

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
    <nav className="navbar">
      <div className="nav-container container">
        <div className="nav-logo">
          ANANDHU<span style={{ color: "var(--accent)" }}> A</span>
        </div>

        {/* Hamburger Menu Icon */}
        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
          <div className={`bar ${isOpen ? "open" : ""}`}></div>
        </div>

        <ul className={`nav-links ${isOpen ? "show" : ""}`}>
          {["Home", "About", "Experience", "Skills", "Certs", "Contact"].map((item) => {
            const id = item === "Home" ? "hero" : item === "Skills" ? "competencies" : item === "Certs" ? "certifications" : item.toLowerCase();
            return (
              <li key={item} onClick={() => setIsOpen(false)}>
                <Link
                  href={`#${id}`}
                  className={`nav-link ${active === id ? "active" : ""}`}
                  suppressHydrationWarning
                >
                  {item}
                </Link>
              </li>
            );
          })}
          <li className="mobile-cta">
            <a href="/anandhu-resume.pdf" download="anandhu-resume.pdf" className="nav-cta" suppressHydrationWarning>
              Download Resume
            </a>
          </li>
        </ul>

        <a href="/anandhu-resume.pdf" download="anandhu-resume.pdf" className="nav-cta desktop-cta" suppressHydrationWarning>
          Download Resume
        </a>
      </div>
    </nav>
  );
};

export default Navbar;

