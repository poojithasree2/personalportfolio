// client/src/components/Skills.js
import React from "react";
import "./Skills.css";

const categories = [
  {
    icon: "⌨️",
    title: "Languages",
    tags: ["Java", "Python", "C", "SQL", "JavaScript", "HTML / CSS"],
  },
  {
    icon: "🛠️",
    title: "Developer Tools",
    tags: ["Git", "GitHub", "VS Code", "Eclipse", "Android Studio"],
  },
  {
    icon: "⚙️",
    title: "Frameworks",
    tags: ["React", "Spring Boot", "JavaFX", "JUnit", "Scikit-Learn", "Pandas", "NumPy"],
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    tags: ["AWS", "Google Cloud", "Docker", "Jenkins", "Linux", "CI/CD"],
  },
  {
    icon: "🗄️",
    title: "Databases",
    tags: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    icon: "🤖",
    title: "ML / AI",
    tags: ["Logistic Regression", "Random Forest", "Feature Engineering", "Model Evaluation", "Generative AI"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-label light reveal">Expertise</div>
      <h2 className="section-title light reveal delay-1">Technical Skills</h2>
      <p className="section-subtitle light reveal delay-2">
        Languages, tools, and frameworks I work with
      </p>

      <div className="skills-grid reveal delay-2">
        {categories.map((cat) => (
          <div className="skill-card" key={cat.title}>
            <span className="skill-icon">{cat.icon}</span>
            <h3>{cat.title}</h3>
            <div className="skill-tags">
              {cat.tags.map((t) => (
                <span className="skill-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
