import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import './Hero.css';

const Hero = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Smart Digital Solutions', 'Innovative Web Experiences', 'Mobile Applications', 'Enterprise Software'],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section className="hero glow" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Building <span ref={el}></span></h1>
          <p className="hero-subtitle">We craft scalable, user-centric web and mobile experiences.</p>
          <div className="hero-buttons">
            <a href="#portfolio" className="btn primary">View Our Work</a>
            <a href="#contact" className="btn secondary">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;