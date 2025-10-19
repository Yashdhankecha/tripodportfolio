import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const location = useLocation();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-logo">
              <h3>Tripod Developers</h3>
              <p className="footer-tagline">Precision. Innovation. Impact.</p>
            </div>
            <p className="footer-description">
              Building smart digital solutions for startups and businesses worldwide.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Navigation</h4>
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</Link>
              ) : (
                <Link to="/#home">Home</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</Link>
              ) : (
                <Link to="/#about">About</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</Link>
              ) : (
                <Link to="/#services">Services</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}>Projects</Link>
              ) : (
                <Link to="/#portfolio">Projects</Link>
              )}
            </div>
            <div className="footer-column">
              <h4>Connect</h4>
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</Link>
              ) : (
                <Link to="/#contact">Contact</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('tech-stack'); }}>Tech Stack</Link>
              ) : (
                <Link to="/#tech-stack">Tech Stack</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection(''); }}>Careers</Link>
              ) : (
                <Link to="/">Careers</Link>
              )}
              {location.pathname === '/' ? (
                <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection(''); }}>Blog</Link>
              ) : (
                <Link to="/">Blog</Link>
              )}
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-of-service">Terms of Service</Link>
              <Link to="/cookie-policy">Cookie Policy</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          
          <p>&copy; 2025 Tripod Developers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;