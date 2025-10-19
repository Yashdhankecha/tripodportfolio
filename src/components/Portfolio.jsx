import React, { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Sanjivani",
      description: "Healthcare management system for hospitals and patient monitoring.",
      techStack: ["python", "React", "Node.js", "MongoDB", "express", "jwt", "google auth", "Tailwind CSS"],
      video: "/videos/1.mp4",
      details: "A comprehensive healthcare management system designed to streamline hospital operations and enhance patient care. Features include patient registration, appointment scheduling, medical records management, and real-time monitoring dashboards."
    },
    {
      id: 2,
      title: "Elevate",
      description: "ERP customization and implementation for placement management for student, college and company.",
      techStack: ["Python", "React", "Node.js", "MongoDB", "express", "jwt", "google auth", "Tailwind CSS"],
      video: "/videos/2.mp4",
      details: "An enterprise resource planning solution tailored for educational institutions. Manages student placements, company interactions, and career services with automated matching algorithms and analytics dashboards."
    },
    {
      id: 3,
      title: "ReWear",
      description: "E-commerce platform for sustainable fashion and clothing resale.",
      techStack: ["Python", "React", "Node.js", "MongoDB", "express", "jwt", "google auth", "Tailwind CSS"],
      video: "/videos/3.mp4",
      details: "A sustainable fashion marketplace connecting buyers and sellers of pre-loved clothing. Features include condition grading, authentication services, and carbon footprint tracking for eco-conscious consumers."
    },
    {
      id: 4,
      title: "LifeLink",
      description: "Healthcare and emergency response management platform for blood donation.",
      techStack: ["React", "Node.js", "MongoDB", "express", "jwt", "google auth", "Tailwind CSS"],
      video: "/videos/4.mp4",
      details: "Emergency response platform connecting blood donors with patients in critical need. Real-time location tracking, blood type matching, and emergency contact systems ensure rapid response in life-saving situations."
    },
    {
      id: 5,
      title: "Fixit Civic Track",
      description: "Civic issue reporting and tracking system.",
      techStack: ["python", "React", "Node.js", "MongoDB", "express", "jwt", "google auth", "Tailwind CSS"],
      video: "/videos/5.mp4",
      details: "Community-driven platform for reporting and resolving civic issues. Citizens can report problems like potholes, broken streetlights, or sanitation issues with GPS tagging and real-time status updates from local authorities."
    },
    {
      id: 6,
      title: "Milkat Post",
      description: "Social posting platform with media upload capabilities to buy/sell/rent properties and society management along with redevelopment and voting system.",
      techStack: ["React", "Node.js", "MongoDB", "express", "jwt", "google auth", "twilio", "cloudinary", "Tailwind CSS"],
      video: "/videos/6.mp4",
      details: "Comprehensive real estate and community management platform. Features property listings, virtual tours, society management tools, voting systems for redevelopment decisions, and integrated communication channels."
    },
    {
      id: 7,
      title: "Maruti",
      description: "Premium beverages distribution company portfolio",
      techStack: ["React", "Tailwind CSS"],
      video: "/videos/7.mp4",
      details: "Elegant portfolio website for a premium beverages distribution company. Showcases product catalog, brand stories, and distributor network with an emphasis on visual appeal and brand identity."
    },
    {
      id: 8,
      title: "Capture-And-Edit",
      description: "Video graphy and photography company portfolio",
      techStack: ["React", "Tailwind CSS"],
      video: "/videos/8.mp4",
      details: "Creative portfolio platform for a videography and photography company. Features gallery displays, client testimonials, service packages, and booking systems with integrated media management."
    },
    {
      id: 9,
      title: "Tripod",
      description: "Company portfolio website showcasing Tripod Developers' services and projects.",
      techStack: ["React", "Tailwind CSS"],
      video: "/videos/9.mp4",
      details: "Our own company portfolio website, demonstrating our capabilities in modern web development. Built with React and Tailwind CSS, featuring responsive design, smooth animations, and intuitive user experience."
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className="our-portfolio" id="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <h2 className="section-title">Our Portfolio</h2>
          <p className="section-subtitle">We transform ideas into scalable, user-centric digital products.</p>
        </div>
        
        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="card-content">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="tech-stack compact">
                  {project.techStack.map((tech, index) => (
                    <span key={index} className="tech-item">{tech}</span>
                  ))}
                </div>
                <button 
                  className="view-project-btn"
                  onClick={() => openModal(project)}
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="portfolio-footer">
          <p className="footer-tagline">
            From concept to delivery, Tripod Developers brings digital projects to life with precision, innovation, and performance.
          </p>
        </div>
      </div>

      {/* Modal Popup */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2 className="modal-title">{selectedProject.title}</h2>
            <div className="modal-video">
              <video 
                src={selectedProject.video} 
                controls 
                autoPlay
                muted
                playsInline
                className="project-video"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="modal-details">
              <p className="modal-description">{selectedProject.details}</p>
              <div className="modal-tech-stack">
                <h3>Tech Stack:</h3>
                <div className="tech-stack">
                  {selectedProject.techStack.map((tech, index) => (
                    <span key={index} className="tech-item">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;