import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "Redux"],
      color: "#6366f1"
    },
    {
      title: "Backend & Cloud",
      skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "AWS"],
      color: "#a855f7"
    },
    {
      title: "AI & Data Science",
      skills: ["Python", "TensorFlow", "Scikit-Learn", "Gemini AI", "Pandas"],
      color: "#06b6d4"
    },
    {
      title: "Core Technologies",
      skills: ["JavaScript ES6+", "HTML5 / CSS3", "Git / GitHub", "Docker", "REST APIs"],
      color: "#f59e0b"
    }
  ];

  return (
    <section id="skills" className="skills-section section-padding">
      <div className="section-header-mini">
        <span className="subtitle">Technical Stack</span>
        <h2 className="title">Proven <span className="gradient-text">Expertise.</span></h2>
      </div>

      <div className="skills-grid-professional">
        {skillCategories.map((category, i) => (
          <motion.div
            key={i}
            className="skill-category-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="category-header">
              <h3>{category.title}</h3>
            </div>
            <div className="skills-tag-list">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
