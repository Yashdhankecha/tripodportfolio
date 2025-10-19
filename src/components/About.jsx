import React from 'react';
import './About.css';

const About = () => {
  const values = [
    { title: 'Innovation', description: 'Pushing boundaries with cutting-edge solutions' },
    { title: 'Quality', description: 'Delivering excellence in every line of code' },
    { title: 'Transparency', description: 'Open communication throughout the process' },
    { title: 'Growth', description: 'Continuous improvement for our clients and team' }
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">About Tripod Developers</h2>
          <p className="about-description">
            We are a modern software agency focused on innovation, performance, and precision. 
            Our team of experts delivers high-quality, scalable, and innovative digital solutions 
            for startups and businesses worldwide.
          </p>
          
          <div className="mission-vision">
            <div className="mission">
              <h3>Mission</h3>
              <p>To transform ideas into high-performing digital products.</p>
            </div>
            <div className="vision">
              <h3>Vision</h3>
              <p>Delivering technology that empowers businesses globally.</p>
            </div>
          </div>
          
          <div className="values">
            <h3>Core Values</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;