import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Certificates.css';

// Certificate Images
import certAiEveryone from '../assets/cert_ai_everyone.png';
import certIntroAiIbm from '../assets/cert_intro_ai_ibm.png';
import certSqlUdemy from '../assets/cert_sql_udemy.png';
import certCanvaSkilling from '../assets/cert_canva_skilling.png';
import certWebFcc from '../assets/cert_web_fcc.png';
import certFrontendPs from '../assets/cert_frontend_ps.png';
import certBackendPs from '../assets/cert_backend_ps.png';
import certDbMeta from '../assets/cert_db_meta.png';

export const defaultCerts = [
  { title: 'AI For Everyone', issuer: 'DeepLearning.AI', image: certAiEveryone },
  { title: 'Introduction to AI', issuer: 'IBM / Coursera', image: certIntroAiIbm },
  { title: 'SQL Bootcamp', issuer: 'Udemy', image: certSqlUdemy },
  { title: 'Canva Bootcamp', issuer: 'Digital Skilling', image: certCanvaSkilling },
  { title: 'HTML/CSS/JS', issuer: 'FreeCodeCamp', image: certWebFcc },
  { title: 'Frontend Internship', issuer: 'PS Coders', image: certFrontendPs },
  { title: 'Backend Internship', issuer: 'PS Coders', image: certBackendPs },
  { title: 'Intro to Database', issuer: 'Meta / Coursera', image: certDbMeta }
];

const Certificates = () => {
  const [certs, setCerts] = useState([]);

  useEffect(() => {

    const saved = localStorage.getItem('munim_certs');
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = parsed.map(p => {
        const def = defaultCerts.find(d => d.title === p.title);
        return {
          ...p,
          image: p.image || (def ? def.image : null)
        };
      });
      setCerts(merged);
    } else {
      setCerts(defaultCerts);
    }
  }, []);

  return (
    <section id="certificates" className="certificates-section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="section-subtitle">Recognition</span>
        <h2 className="section-title">Certificates & <span className="gradient-text">Achievements</span></h2>
        <div className="section-underline"></div>
      </motion.div>

      <div className="certs-grid">
        {certs.map((cert, i) => (
          <motion.div
            key={i}
            className="cert-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -10 }}
          >
            <div className="cert-image-container">
              {cert.image ? (
                <img src={cert.image} alt={cert.title} className="cert-image" />
              ) : (
                <div className="cert-placeholder">
                  <span>{cert.title.charAt(0)}</span>
                </div>
              )}
            </div>
            <div className="cert-info">
              <div className="cert-text">
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
