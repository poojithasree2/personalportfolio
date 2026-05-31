// client/src/components/Navbar.js
import React, { useState, useEffect } from "react";
import "./Navbar.css";

const links = [
  { href: "#about",         label: "About" },
  { href: "#skills",        label: "Skills" },
  { href: "#projects",      label: "Projects" },
  { href: "#certifications",label: "Certs" },
  { href: "#experience",    label: "Activity" },
  { href: "#contact",       label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <a className="nav-logo" href="#hero">
        Poojitha<span className="dot">.</span>
      </a>

      {/* Desktop links */}
      <ul className="nav-links desktop">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className={`hamburger${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Mobile drawer */}
      <div className={`mobile-drawer${menuOpen ? " open" : ""}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
