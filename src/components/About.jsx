import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const [stats, setStats] = useState([
    { label: 'Experience', value: '3+ Years' },
    { label: 'Projects', value: '50+ Done' },
    { label: 'Presence', value: 'Global' },
  ]);

  useEffect(() => {
    const savedStats = localStorage.getItem('munim_stats');
    if (savedStats) {
      const parsed = JSON.parse(savedStats);
      if (parsed.length > 0) {
        // Map Admin Panel fields (title/text) to Stat fields (label/value)
        setStats(parsed.map(s => ({
          label: s.title,
          value: s.text
        })));
      }
    }
  }, []);

  const bioCards = [
    {
      title: "Who I Am",
      text: "A passionate Software Engineer with a deep obsession for clean code and intuitive architecture. I bridge the gap between complex backend logic and seamless frontend experiences."
    },
    {
      title: "My Philosophy",
      text: "I believe that technology should be invisible. My goal is to build intelligent systems that solve real-world problems while feeling effortless to the end user."
    }
  ];

  return (
    <section id="about" className="about-section section-padding">
      <div className="section-header-mini">
        <span className="subtitle">The Story</span>
        <h2 className="title">Personal <span className="gradient-text">Excellence.</span></h2>
      </div>

      <div className="about-bento-grid">
        <motion.div 
          className="bento-main glass-card"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {bioCards.map((card, i) => (
            <div key={i} className="bio-card">
              <div className="bio-card-header">
                <h3>{card.title}</h3>
              </div>
              <p>{card.text}</p>
            </div>
          ))}
        </motion.div>

        <div className="bento-side">
          {stats.map((stat, i) => (
        <motion.div
          key={i}
          className="stat-card glass-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="stat-info">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
