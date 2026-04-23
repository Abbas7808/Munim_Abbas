import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

export const defaultExperience = [
  {
    role: 'MERN Stack Developer',
    company: 'Freelance / Self-employed',
    period: '2024 - Present',
    desc: 'Developing full-stack applications with React, Node.js, and MongoDB. Focusing on scalable architecture and AI integration.',
    location: 'Remote'
  },
  {
    role: 'Volunteer Web Developer',
    company: 'KIC / NIC',
    period: '1 Year',
    desc: 'Contributed to community projects and internal tools. Gained hands-on experience in collaborative development environments.',
    location: 'Peshawar, PK'
  },
  {
    role: 'SEO Intern',
    company: 'Mt Marketing Islamabad',
    period: '3 Months',
    desc: 'Optimized web content for search engines, conducted keyword research, and improved organic reach for various clients.',
    location: 'Islamabad'
  },
  {
    role: 'Content Writer',
    company: 'Digital Smart Cities Kohat',
    period: '6 Months',
    desc: 'Created technical and marketing content focused on smart city initiatives and technological advancements.',
    location: 'Kohat'
  },
  {
    role: 'Intern',
    company: 'PS Coders',
    period: 'Summer 2023',
    desc: 'Assisted in front-end development tasks and learned professional workflow and agile methodologies.',
    location: 'Remote'
  }
];

const Experience = () => {
  const [experiences, setExperiences] = useState(defaultExperience);

  useEffect(() => {
    const savedExp = localStorage.getItem('munim_exp');
    if (savedExp) {
      const parsed = JSON.parse(savedExp);
      if (parsed.length > 0) {
        setExperiences(parsed);
      }
    }
  }, []);

  return (
    <section id="experience" className="experience-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="section-subtitle">Career Path</span>
        <h2 className="section-title">My <span className="gradient-text">Experience</span></h2>
        <div className="section-underline"></div>
      </motion.div>

      <div className="timeline-container">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            className="timeline-item"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="timeline-dot">
              <span>•</span>
            </div>
            <div className="timeline-content glass-card">
              <div className="exp-header">
                <h3>{exp.role}</h3>
                <span className="exp-period">{exp.period}</span>
              </div>
              <h4 className="exp-company">{exp.company}</h4>
              <p className="exp-desc">{exp.desc}</p>
              <div className="exp-footer">
                <span className="exp-location">{exp.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
