import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Award, FileText, Plus, Trash2, X, Lock, Save, RotateCcw } from 'lucide-react';
import { defaultProjects } from './Projects';
import { defaultCerts } from './Certificates';
import { defaultExperience } from './Experience';
import './AdminPanel.css';

const AdminPanel = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // New Secure Password
    if (passwordInput === 'Munim@2026') {
      setIsAuthorized(true);
    } else {
      alert('Incorrect Password');
    }
  };

  useEffect(() => {
    const savedProjects = localStorage.getItem('munim_projects');
    const savedStats = localStorage.getItem('munim_stats');
    const savedCerts = localStorage.getItem('munim_certs');
    const savedExp = localStorage.getItem('munim_exp');

    // Projects: Load saved or defaults
    if (savedProjects) {
      const parsed = JSON.parse(savedProjects);
      setProjects(parsed.length > 0 ? parsed : defaultProjects);
    } else {
      setProjects(defaultProjects);
    }

    // Stats: Load saved or defaults
    if (savedStats) {
      const parsed = JSON.parse(savedStats);
      setAchievements(parsed.length > 0 ? parsed : [
        { title: 'Experience', text: '3+ Years' },
        { title: 'Projects', text: '50+ Done' },
        { title: 'Presence', text: 'Global' },
      ]);
    } else {
      setAchievements([
        { title: 'Experience', text: '3+ Years' },
        { title: 'Projects', text: '50+ Done' },
        { title: 'Presence', text: 'Global' },
      ]);
    }

    // Certificates: Load saved or defaults
    if (savedCerts) {
      const parsed = JSON.parse(savedCerts);
      setCertificates(parsed.length > 0 ? parsed : defaultCerts);
    } else {
      setCertificates(defaultCerts);
    }

    // Experience: Load saved or defaults
    if (savedExp) {
      const parsed = JSON.parse(savedExp);
      setExperiences(parsed.length > 0 ? parsed : defaultExperience);
    } else {
      setExperiences(defaultExperience);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('munim_projects', JSON.stringify(projects));
    localStorage.setItem('munim_stats', JSON.stringify(achievements));
    localStorage.setItem('munim_certs', JSON.stringify(certificates));
    localStorage.setItem('munim_exp', JSON.stringify(experiences));
    alert('Progress saved to local storage! Refresh the page to see changes.');
    onClose();
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data to defaults? Your current changes will be lost.')) {
      // Clear Local Storage Keys
      localStorage.removeItem('munim_projects');
      localStorage.removeItem('munim_stats');
      localStorage.removeItem('munim_certs');
      localStorage.removeItem('munim_exp');

      // Clear the local state too
      setProjects(defaultProjects);
      setCertificates(defaultCerts);
      setExperiences(defaultExperience);
      setAchievements([
        { title: 'Experience', text: '3+ Years' },
        { title: 'Projects', text: '50+ Done' },
        { title: 'Presence', text: 'Global' },
      ]);
      
      alert('System restored to defaults! Click OK to refresh.');
      window.location.reload();
    }
  };

  const addItem = () => {
    if (activeTab === 'projects') {
      setProjects([{ name: 'New Project', desc: '', tech: [], color: 'rgba(99, 102, 241, 0.5)' }, ...projects]);
    } else if (activeTab === 'achievements') {
      setAchievements([{ title: 'New Achievement', text: '' }, ...achievements]);
    } else if (activeTab === 'certificates') {
      setCertificates([{ title: 'New Certificate', issuer: '' }, ...certificates]);
    } else {
      setExperiences([{ role: 'New Role', company: '', period: '', desc: '', location: '' }, ...experiences]);
    }
  };

  const removeItem = (index) => {
    if (activeTab === 'projects') {
       setProjects(projects.filter((_, i) => i !== index));
    } else if (activeTab === 'achievements') {
       setAchievements(achievements.filter((_, i) => i !== index));
    } else if (activeTab === 'certificates') {
       setCertificates(certificates.filter((_, i) => i !== index));
    } else {
       setExperiences(experiences.filter((_, i) => i !== index));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="admin-overlay">
          <motion.div 
            className="admin-modal glass-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <div className="admin-header">
              <h2><Layout className="header-icon" /> <span className="gradient-text">Admin Panel</span></h2>
              <button onClick={onClose} className="close-btn" aria-label="Close">
                <X size={24} />
              </button>
            </div>

            {!isAuthorized ? (
              <div className="admin-login-screen">
                <div className="login-icon-wrapper">
                  <Lock size={48} className="lock-icon" />
                </div>
                <h3>Secure Access</h3>
                <p>Please enter the administrator password to continue.</p>
                <form onSubmit={handleLogin} className="login-form">
                  <input 
                    type="password" 
                    value={passwordInput} 
                    onChange={(e) => setPasswordInput(e.target.value)} 
                    placeholder="••••••••"
                    autoFocus
                  />
                  <button type="submit" className="btn-primary">Unlock Panel</button>
                </form>
              </div>
            ) : (
              <>
                <div className="admin-tabs">
                  <button
                    className={activeTab === 'projects' ? 'active' : ''}
                    onClick={() => setActiveTab('projects')}
                  >
                    <Layout size={18} /> Projects
                  </button>
                  <button
                    className={activeTab === 'achievements' ? 'active' : ''}
                    onClick={() => setActiveTab('achievements')}
                  >
                    <Award size={18} /> Stats
                  </button>
                  <button
                    className={activeTab === 'certificates' ? 'active' : ''}
                    onClick={() => setActiveTab('certificates')}
                  >
                    <FileText size={18} /> Certs
                  </button>
                  <button
                    className={activeTab === 'experience' ? 'active' : ''}
                    onClick={() => setActiveTab('experience')}
                  >
                    <Award size={18} /> Career
                  </button>
                </div>

                <div className="admin-content">
                  {activeTab === 'projects' && (
                    <div className="item-list">
                      {projects.map((proj, idx) => (
                        <div key={idx} className="admin-item glass-effect">
                          <div className="item-controls">
                            <input 
                              value={proj.name} 
                              onChange={(e) => {
                                  const newP = [...projects];
                                  newP[idx].name = e.target.value;
                                  setProjects(newP);
                              }} 
                              placeholder="Project Name"
                              className="item-title-input"
                            />
                            <button className="delete-btn" onClick={() => removeItem(idx)} title="Delete Item">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <textarea 
                            value={proj.desc} 
                            onChange={(e) => {
                                const newP = [...projects];
                                newP[idx].desc = e.target.value;
                                setProjects(newP);
                            }} 
                            placeholder="Description"
                            rows="3"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'achievements' && (
                    <div className="item-list">
                      {achievements.map((stat, idx) => (
                        <div key={idx} className="admin-item glass-effect">
                          <div className="item-controls">
                            <input 
                              value={stat.title} 
                              onChange={(e) => {
                                  const newS = [...achievements];
                                  newS[idx].title = e.target.value;
                                  setAchievements(newS);
                              }} 
                              placeholder="Achievement Title"
                              className="item-title-input"
                            />
                            <button className="delete-btn" onClick={() => removeItem(idx)} title="Delete Item">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <input 
                            value={stat.text} 
                            onChange={(e) => {
                                const newS = [...achievements];
                                newS[idx].text = e.target.value;
                                setAchievements(newS);
                            }} 
                            placeholder="Details"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'certificates' && (
                    <div className="item-list">
                       {certificates.map((cert, idx) => (
                        <div key={idx} className="admin-item glass-effect">
                          <div className="item-controls">
                            <input 
                              value={cert.title} 
                              onChange={(e) => {
                                  const newC = [...certificates];
                                  newC[idx].title = e.target.value;
                                  setCertificates(newC);
                              }} 
                              placeholder="Certificate Name"
                              className="item-title-input"
                            />
                            <button className="delete-btn" onClick={() => removeItem(idx)} title="Delete Item">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <input 
                            value={cert.issuer} 
                            onChange={(e) => {
                                const newC = [...certificates];
                                newC[idx].issuer = e.target.value;
                                setCertificates(newC);
                            }} 
                            placeholder="Issuer"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'experience' && (
                    <div className="item-list">
                       {experiences.map((exp, idx) => (
                        <div key={idx} className="admin-item glass-effect">
                          <div className="item-controls">
                            <input 
                              value={exp.role} 
                              onChange={(e) => {
                                  const newE = [...experiences];
                                  newE[idx].role = e.target.value;
                                  setExperiences(newE);
                              }} 
                              placeholder="Role Title"
                              className="item-title-input"
                            />
                            <button className="delete-btn" onClick={() => removeItem(idx)} title="Delete Item">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          <div className="admin-grid-inputs">
                            <input 
                              value={exp.company} 
                              onChange={(e) => {
                                  const newE = [...experiences];
                                  newE[idx].company = e.target.value;
                                  setExperiences(newE);
                              }} 
                              placeholder="Company"
                            />
                            <input 
                              value={exp.period} 
                              onChange={(e) => {
                                  const newE = [...experiences];
                                  newE[idx].period = e.target.value;
                                  setExperiences(newE);
                              }} 
                              placeholder="Period (e.g. 2024 - Present)"
                            />
                            <input 
                              value={exp.location} 
                              onChange={(e) => {
                                  const newE = [...experiences];
                                  newE[idx].location = e.target.value;
                                  setExperiences(newE);
                              }} 
                              placeholder="Location"
                            />
                          </div>
                          <textarea 
                            value={exp.desc} 
                            onChange={(e) => {
                                const newE = [...experiences];
                                newE[idx].desc = e.target.value;
                                setExperiences(newE);
                            }} 
                            placeholder="Description"
                            rows="2"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="admin-footer">
                  <div className="footer-left">
                    <button className="reset-btn" onClick={handleReset} title="Restore Defaults">
                      <RotateCcw size={18} /> Reset
                    </button>
                    <button className="add-btn" onClick={addItem}>
                      <Plus size={18} /> Add New
                    </button>
                  </div>
                  <button className="save-btn btn-primary" onClick={handleSave}>
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminPanel;
