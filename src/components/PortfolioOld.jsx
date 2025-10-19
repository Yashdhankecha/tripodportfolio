import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping experience with payment integration.',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      title: 'Task Management App',
      description: 'Collaborative productivity tool for teams and individuals.',
      tags: ['React Native', 'Firebase', 'Redux']
    },
    {
      title: 'Healthcare Dashboard',
      description: 'Data visualization platform for medical professionals.',
      tags: ['Vue.js', 'D3.js', 'Express']
    },
    {
      title: 'Finance Analytics',
      description: 'Real-time financial data processing and visualization.',
      tags: ['Angular', 'Python', 'PostgreSQL']
    },
    {
      title: 'Social Media App',
      description: 'Modern social networking platform with real-time messaging.',
      tags: ['React Native', 'Socket.io', 'MongoDB']
    },
    {
      title: 'Enterprise Resource Planner',
      description: 'Comprehensive business management solution.',
      tags: ['React', 'Java Spring', 'MySQL']
    }
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">
        <h2 className="section-title">Our Portfolio</h2>
        <p className="section-subtitle">Explore our recent projects and case studies</p>
        
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="portfolio-image">
                <div className="image-placeholder"></div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
                <div className="portfolio-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="portfolio-btn">View Case Study</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="portfolio-cta">
          <a href="#portfolio" className="btn primary">Explore Our Work</a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;