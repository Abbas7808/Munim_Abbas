import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const Contact = () => {
  return (
    <section id="contact" className="contact-section section-padding">
      <div className="contact-professional-container glass-card">
        <div className="contact-info-panel">
          <div className="contact-header-v2">
            <span className="subtitle">Get In Touch</span>
            <h2 className="title">Let's build <br /><span className="gradient-text">the future.</span></h2>
          </div>

          <div className="contact-methods">
            <div className="method-item">
              <div className="method-icon"><Mail size={20} /></div>
              <div className="method-detail">
                <span>Email me at</span>
                <p>munimabbas594@gmail.com</p>
              </div>
            </div>
            <div className="method-item">
              <div className="method-icon"><MapPin size={20} /></div>
              <div className="method-detail">
                <span>Location</span>
                <p>Pakistan, Remote</p>
              </div>
            </div>
          </div>

          <div className="contact-social-pills">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" title="GitHub"><GithubIcon size={20} /></a>
            <a href="https://www.linkedin.com/in/munimabbas" target="_blank" rel="noopener noreferrer" title="LinkedIn"><LinkedinIcon size={20} /></a>
          </div>
        </div>

        <div className="contact-form-panel">
          <form className="pro-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Tell me about your project..." rows="5"></textarea>
            </div>
            <button type="submit" className="pro-submit-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
