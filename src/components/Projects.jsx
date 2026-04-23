import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

// Project Images
import medNovaImg from '../assets/med-nova.png';
import smartAddaImg from '../assets/smart-adda.png';
import masjidMgmtImg from '../assets/masjid-mgmt.png';
import posSystemImg from '../assets/pos-system.png';
import scholarshipImg from '../assets/scholarship.png';
import eventAuraImg from '../assets/event-aura.png';

export const defaultProjects = [
  {
    name: 'Med Nova',
    desc: 'A robust SaaS healthcare platform designed to streamline clinical operations. Features include secure patient records, automated appointment scheduling, and real-time health metrics visualization.',
    features: ['Automated Booking', 'Patient Analytics', 'Secure Records'],
    tech: ['React', 'Node.js', 'Firebase'],
    isLarge: true,
    image: medNovaImg
  },
  {
    name: 'Smart Adda',
    desc: 'A high-traffic luxury transportation booking platform. Implemented a real-time seat mapping engine and secure payment gateway integration for seamless coach reservations.',
    features: ['Real-time Mapping', 'Secure Payments', 'Coach Tracking'],
    tech: ['React', 'Socket.io', 'MERN'],
    isLarge: false,
    image: smartAddaImg
  },
  {
    name: 'Masjid Mgmt',
    desc: 'An all-in-one community engagement portal for Islamic centers, including modules for donation tracking, prayer time automation, and community event management.',
    features: ['Donation Tracking', 'Prayer Automation', 'Event Portal'],
    tech: ['React', 'PostgreSQL', 'Tailwind'],
    isLarge: false,
    image: masjidMgmtImg
  },
  {
    name: 'POS System',
    desc: 'Enterprise-grade retail management solution supporting multi-outlet synchronization, intelligent inventory forecasting, and high-speed checkout interfaces.',
    features: ['Inventory AI', 'Financial Reporting', 'Multi-store Sync'],
    tech: ['Express', 'MySQL', 'Redux'],
    isLarge: true,
    image: posSystemImg
  },
  {
    name: 'Scholarship AI',
    desc: 'Advanced analytical tool leveraging machine learning to predict scholarship award probabilities based on historical academic data and performance metrics.',
    features: ['ML Predictions', 'Data Analytics', 'Actionable Insights'],
    tech: ['Python', 'Scikit-Learn', 'Flask'],
    isLarge: false,
    image: scholarshipImg
  },
  {
    name: 'Event Aura',
    desc: 'Premium end-to-end event management system featuring digital ticketing with QR validation, venue capacity analytics, and automated marketing integrations.',
    features: ['QR Ticketing', 'Capacity Analytics', 'Venue Mgmt'],
    tech: ['Node.js', 'PostgreSQL'],
    isLarge: false,
    image: eventAuraImg
  }
];

const Projects = () => {
  const [projectList, setProjectList] = useState([]);

  useEffect(() => {

    const saved = localStorage.getItem('munim_projects');
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = parsed.map(p => {
        const def = defaultProjects.find(d => d.name === p.name);
        return {
          ...p,
          image: p.image || (def ? def.image : null),
          isLarge: def ? def.isLarge : false,
          features: p.features || (def ? def.features : []),
          tech: p.tech || (def ? def.tech : [])
        };
      });
      setProjectList(merged);
    } else {
      setProjectList(defaultProjects);
    }
  }, []);

  return (
    <section id="projects" className="projects-section section-padding">
      <div className="section-header-mini">
        <span className="subtitle">Project Showcase</span>
        <h2 className="title">Portfolio of <span className="gradient-text">Excellence</span></h2>
        <div className="underline"></div>
      </div>

        <div className="projects-grid-professional">
          {projectList.map((project, i) => (
            <motion.div
              key={i}
              className={`project-card-v2 ${project.isLarge ? 'large' : ''} glass-card`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="project-preview">
                {project.image ? (
                  <img src={project.image} alt={project.name} className="project-image" />
                ) : (
                  <div className="project-placeholder">
                    <span>{project.name.charAt(0)}</span>
                  </div>
                )}
              </div>
            <div className="project-details">
              <div className="project-top">
                <h3>{project.name}</h3>
                <div className="project-tags">
                  {project.tech.map((t, idx) => <span key={idx} className="tech-tag">{t}</span>)}
                </div>
              </div>
              <p className="project-desc">{project.desc}</p>
              
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
