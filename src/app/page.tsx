"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/ExperienceTimeline";
import Competencies from "@/components/Competencies";
import Certifications from "@/components/Certifications";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <main suppressHydrationWarning>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Competencies />
      <Certifications />
      <Awards />
      <Contact />
      <Footer />

      {/* Scroll to Top Button */}
      <button
        style={{
          ...scrollTopStyle,
          opacity: showScroll ? 1 : 0,
          transform: showScroll ? "translateY(0)" : "translateY(10px)",
          pointerEvents: showScroll ? "auto" : "none",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
    </main>
  );
}

const scrollTopStyle: React.CSSProperties = {
  position: "fixed",
  bottom: "2rem",
  right: "2rem",
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  background: "var(--accent)",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s",
  zIndex: 99,
  boxShadow: "0 4px 12px rgba(37,99,235,0.3)",
};
