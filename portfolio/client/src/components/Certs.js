// client/src/components/Certs.js
import React, { useEffect, useState } from "react";
import "./Certs.css";

export default function Certs() {
  const [certs,   setCerts]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/certs")
      .then((r) => r.json())
      .then((d) => { setCerts(d.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section id="certifications" className="certs">
      <div className="section-label reveal">Credentials</div>
      <h2 className="section-title reveal delay-1">Certifications</h2>
      <p className="section-subtitle reveal delay-2">Oracle Cloud &amp; industry-recognised achievements</p>

      {loading && <p style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Loading…</p>}

      {!loading && (
        <div className="certs-grid">
          {certs.map((c, i) => (
            <div
              className="cert-card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              key={c._id}
            >
              <div className="cert-icon">{c.icon}</div>
              <div className="cert-info">
                <h3>{c.title}</h3>
                <div className="cert-meta">
                  <span className="cert-date">{c.date}</span>
                  {c.issuer && <span className="cert-issuer">· {c.issuer}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
