// client/src/components/About.js
import React from "react";
import "./About.css";

const courses = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "Database Management",
  "Full Stack Development",
  "CI/CD & DevOps",
  "Software Modelling",
  "Computer Architecture",
  "OOP Principles",
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-label reveal">Background</div>
      <h2 className="section-title reveal delay-1">Who I Am</h2>
      <p className="section-subtitle reveal delay-2">Building with purpose, learning with curiosity</p>

      <div className="about-grid">
        {/* Left: text */}
        <div className="about-text reveal delay-2">
          <p>
            I'm <strong>Poojitha Sree Avulapati</strong>, a third-year Computer Science
            student at KL Deemed to be University in Vijayawada. I build full-stack
            solutions that are both technically robust and practically impactful.
          </p>
          <p>
            My work spans <strong>machine learning systems</strong> (fraud detection
            with Scikit-Learn), <strong>microservices architectures</strong> (Spring Boot
            + Docker + AWS), and <strong>GUI applications</strong> (JavaFX banking
            systems).
          </p>
          <p>
            Beyond the keyboard, I'm an active member of the{" "}
            <strong>ZeroOne Code Club</strong> at KL University, where I help organise
            workshops, coding sessions, and competitions.
          </p>

          <div className="edu-card">
            <span className="edu-badge">B.Sc CS</span>
            <h3>KL Deemed to be University</h3>
            <div className="edu-school">Vijayawada, Andhra Pradesh</div>
            <div className="edu-period">Sep 2023 – May 2027</div>
          </div>
        </div>

        {/* Right: coursework */}
        <div className="about-right reveal delay-3">
          <div className="section-label" style={{ marginBottom: "1.2rem" }}>Coursework</div>
          <div className="course-grid">
            {courses.map((c) => (
              <div className="course-chip" key={c}>{c}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
