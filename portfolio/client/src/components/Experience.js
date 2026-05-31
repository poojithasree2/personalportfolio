// client/src/components/Experience.js
import React from "react";
import "./Experience.css";

const activities = [
  {
    tag: "2024 — Present",
    role: "Technical Club Member",
    org: "ZeroOne Code Club · KL University",
    points: [
      "Organised technical workshops and coding events to promote programming among students.",
      "Collaborated on coding sessions and discussions on emerging technologies.",
      "Assisted in coordinating coding competitions for the university community.",
    ],
  },
  {
    tag: "Leadership",
    role: "Team Leader",
    org: "Technical Club · KL University",
    points: [
      "Led a team of students in organising technical activities.",
      "Facilitated communication and teamwork across cross-functional student groups.",
    ],
  },
  {
    tag: "Volunteer",
    role: "NSS Volunteer",
    org: "National Service Scheme",
    points: [
      "Participated in community service including awareness drives and social outreach.",
      "Contributed to impactful programs serving the wider community.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="section-label reveal">Involvement</div>
      <h2 className="section-title reveal delay-1">Experience &amp; Leadership</h2>
      <p className="section-subtitle reveal delay-2">Contributing beyond the classroom</p>

      <div className="exp-grid">
        {activities.map((a, i) => (
          <div className="exp-card reveal" style={{ transitionDelay: `${(i + 1) * 0.1}s` }} key={a.role}>
            <span className="exp-tag">{a.tag}</span>
            <h3>{a.role}</h3>
            <div className="exp-org">{a.org}</div>
            <ul>
              {a.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
