import React from 'react';
import './TechStack.css';

const TechStack = () => {
  const technologies = [
    { name: 'React', icon: 'react' },
    { name: 'Node.js', icon: 'node' },
    { name: 'Express', icon: 'express' },
    { name: 'MongoDB', icon: 'mongo' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'PHP', icon: 'php' },
    { name: 'Tailwind', icon: 'tailwind' },
    { name: 'React Native', icon: 'react-native' },
    { name: 'GitHub', icon: 'github' },
    { name: 'Firebase', icon: 'firebase' },
    { name: 'Warp AI', icon: 'warp' }
  ];

  return (
    <section className="tech-stack">
      <div className="tech-stack-container">
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-subtitle">We build with modern, battle-tested technologies</p>
        
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-card">
              <div className="tech-icon">
                <div className="icon-placeholder"></div>
              </div>
              <span className="tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;