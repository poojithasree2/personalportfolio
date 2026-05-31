// client/src/components/Hero.js
import React, { useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      setTimeout(() => el.classList.add("visible"), 200 + i * 130);
    });
  }, []);

  const addRef = (i) => (el) => { itemsRef.current[i] = el; };

  return (
    <section id="hero" className="hero">
      {/* Left panel */}
      <div className="hero-left">
        <div className="hero-eyebrow reveal" ref={addRef(0)}>
          Computer Science Student
        </div>

        <h1 className="hero-name reveal" ref={addRef(1)}>
          Poojitha<br />
          Sree<br />
          <span className="gold">Avulapati</span>
        </h1>

        <p className="hero-title reveal" ref={addRef(2)}>
          Full-Stack Developer &amp; AI Enthusiast
        </p>

        <p className="hero-desc reveal" ref={addRef(3)}>
          Crafting intelligent systems and scalable web architectures — from
          ML-powered fraud detection to microservices platforms deployed on AWS.
          Currently pursuing B.Sc. CS at KL University, Vijayawada.
        </p>

        <div className="hero-cta reveal" ref={addRef(4)}>
          <a className="btn-primary" href="#projects">
            <span>View Projects</span>
          </a>
          <a className="btn-outline" href="#contact">
            Get In Touch
          </a>
        </div>

        {/* Stats */}
        <div className="hero-stats reveal" ref={addRef(5)}>
          <div className="stat">
            <span className="stat-number">3+</span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="stat">
            <span className="stat-number">5</span>
            <span className="stat-label">Certifications</span>
          </div>
          <div className="stat">
            <span className="stat-number">2027</span>
            <span className="stat-label">Graduating</span>
          </div>
        </div>
      </div>

      {/* Right panel – decorative */}
      <div className="hero-right" aria-hidden="true">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-code">
          <span className="c">// Poojitha Sree Avulapati</span>{"\n"}
          <span className="kw">const</span> developer = {"{"}{"\n"}
          {"  "}education: <span className="str">"KL University"</span>,{"\n"}
          {"  "}focus: [{"\n"}
          {"    "}<span className="str">"Full-Stack"</span>,{"\n"}
          {"    "}<span className="str">"ML / AI"</span>,{"\n"}
          {"    "}<span className="str">"Cloud / DevOps"</span>
          {"\n"}{"  "}],{"\n"}
          {"  "}<span className="fn">build</span>: () =&gt; <span className="str">"solutions"</span>{"\n"}
          {"}"};{"\n\n"}
          <span className="c">// Oracle Certified  ✓</span>{"\n"}
          <span className="c">// Cloud Practitioner ✓</span>{"\n"}
          <span className="c">// Status: Open to Work</span>
        </div>
      </div>
    </section>
  );
}
