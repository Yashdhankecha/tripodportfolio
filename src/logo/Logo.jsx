import React from 'react';
import './Logo.css';
import logoImage from './logo.png';

const Logo = () => {
  return (
    <div className="logo">
      <img src={logoImage} alt="Tripod Developers Logo" className="logo-image" />
    </div>
  );
};

export default Logo;