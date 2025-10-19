import React from 'react';
import './Process.css';

const Process = () => {
  const steps = [
    { 
      title: 'Understanding Needs', 
      description: 'We dive deep into your business goals and user requirements.' 
    },
    { 
      title: 'Planning & Design', 
      description: 'Creating detailed project plans and intuitive designs.' 
    },
    { 
      title: 'Development & Testing', 
      description: 'Building and rigorously testing the solution.' 
    },
    { 
      title: 'Launch & Support', 
      description: 'Deploying and providing ongoing maintenance support.' 
    }
  ];

  return (
    <section className="process">
      <div className="process-container">
        <h2 className="section-title">Our Process</h2>
        <p className="section-subtitle">A streamlined approach to digital success</p>
        
        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">
                <span>{index + 1}</span>
              </div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-line"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;