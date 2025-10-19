import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../logo/Logo';
import logoImage from '../logo/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    closeMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" onClick={closeMenu}>
            <Logo />
          </Link>
        </div>
        <div className="nav-menu-icon" onClick={toggleMenu}>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</Link>
            ) : (
              <Link to="/#home" className="nav-link" onClick={closeMenu}>Home</Link>
            )}
          </li>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</Link>
            ) : (
              <Link to="/#about" className="nav-link" onClick={closeMenu}>About</Link>
            )}
          </li>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</Link>
            ) : (
              <Link to="/#services" className="nav-link" onClick={closeMenu}>Services</Link>
            )}
          </li>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}>Portfolio</Link>
            ) : (
              <Link to="/#portfolio" className="nav-link" onClick={closeMenu}>Portfolio</Link>
            )}
          </li>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('tech-stack'); }}>Tech Stack</Link>
            ) : (
              <Link to="/#tech-stack" className="nav-link" onClick={closeMenu}>Tech Stack</Link>
            )}
          </li>
          <li className="nav-item">
            {location.pathname === '/' ? (
              <Link to="/" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</Link>
            ) : (
              <Link to="/#contact" className="nav-link" onClick={closeMenu}>Contact</Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;