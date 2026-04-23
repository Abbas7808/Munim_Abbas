import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import './Footer.css';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const Footer = ({ openAdmin }) => {
  const [clicks, setClicks] = useState(0);

  const handleLogoClick = () => {
    const newClicks = clicks + 1;
    if (newClicks >= 3) {
      openAdmin();
      setClicks(0);
    } else {
      setClicks(newClicks);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <span className="gradient-text">MUNIM</span> ABBAS
        </div>
        
        <div className="footer-social">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GithubIcon size={20} />
          </a>
          <a href="https://www.linkedin.com/in/munimabbas" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={20} />
          </a>
          <a href="mailto:munimabbas594@gmail.com" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

        <p>© 2026 Munim Abbas. Software Engineer & AI Specialist.</p>
      </div>
    </footer>
  );
};

export default Footer;
