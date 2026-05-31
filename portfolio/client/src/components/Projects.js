// client/src/components/Projects.js
import React, { useEffect, useState } from "react";
import "./Projects.css";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load projects");
        return res.json();
      })
      .then((data) => { setProjects(data.data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  return (
    <section id="projects" className="projects">
      <div className="section-label reveal">Work</div>
      <h2 className="section-title reveal delay-1">Featured Projects</h2>
      <p className="section-subtitle reveal delay-2">End-to-end solutions from concept to deployment</p>

      {loading && <p className="status-msg">Loading projects…</p>}
      {error   && <p className="status-msg error">{error} — check that the server is running.</p>}

      {!loading && !error && (
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card reveal" style={{ transitionDelay: `${i * 0.1}s` }} key={p._id}>
              <div className="project-number">{p.number}</div>
              <div className="project-date">{p.date}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span className="stack-tag" key={s}>{s}</span>
                ))}
              </div>
              {p.github && (
                <a className="project-link" href={p.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
