import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { 
      title: 'Web Development', 
      description: 'Custom websites and web applications built with modern technologies.',
      icon: 'laptop'
    },
    { 
      title: 'Mobile App Development', 
      description: 'Native and cross-platform mobile solutions for iOS and Android.',
      icon: 'mobile'
    },
    { 
      title: 'UI/UX Design', 
      description: 'Intuitive and engaging user interfaces with exceptional User Experience (UX)',
      icon: 'design'
    },
    { 
      title: 'Backend & API Development', 
      description: 'Robust server-side solutions and RESTful API integrations.',
      icon: 'backend'
    },
    { 
      title: 'Custom Software Solutions', 
      description: 'Tailored software products designed for your specific business needs.',
      icon: 'software'
    },
    { 
      title: 'Cloud & Deployment Support', 
      description: 'Scalable cloud infrastructure and seamless deployment solutions.',
      icon: 'cloud'
    }
  ];

  // Simple icon component for service icons
  const ServiceIcon = ({ icon }) => {
    const getIcon = () => {
      switch(icon) {
        case 'laptop':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 7H21V17H3V7Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 7H22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 21H16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        case 'mobile':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15H12.01M8 21H16C17.1046 21 18 20.1046 18 19V5C18 3.89543 17.1046 3 16 3H8C6.89543 3 6 3.89543 6 5V19C6 20.1046 6.89543 21 8 21Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        case 'design':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L3 12H12L21 3L12 3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 12L12 21L21 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        case 'backend':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7H20M4 12H20M4 17H12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 15V19L20 17L16 15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        case 'software':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        case 'cloud':
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 15C3 17.2091 4.79086 19 7 19H17C19.2091 19 21 17.2091 21 15C21 12.7909 19.2091 11 17 11H16.4706C16.1681 9.84198 15.4157 8.82373 14.3782 8.20964C13.3407 7.59555 12.1067 7.43816 10.9675 7.77454C9.82825 8.11092 8.88669 8.91074 8.37183 9.98015C7.85698 11.0496 7.81593 12.2904 8.25902 13.3895L8.27157 13.4216C8.28327 13.4537 8.28942 13.4875 8.28942 13.5216C8.28942 13.5557 8.28327 13.5895 8.27157 13.6216L8.25902 13.6537C7.81593 14.7528 7.85698 15.9936 8.37183 17.0631C8.88669 18.1325 9.82825 18.9323 10.9675 19.2687C12.1067 19.6051 13.3407 19.4477 14.3782 18.8336C15.4157 18.2195 16.1681 17.2013 16.4706 16.0432H17C17.5304 16.0432 18.0391 15.8325 18.4142 15.4574C18.7893 15.0823 19 14.5736 19 14.0432C19 13.5128 18.7893 13.0041 18.4142 12.629C18.0391 12.2539 17.5304 12.0432 17 12.0432H7C6.46957 12.0432 5.96086 11.8325 5.58579 11.4574C5.21071 11.0823 5 10.5736 5 10.0432C5 9.51279 5.21071 9.00408 5.58579 8.62901C5.96086 8.25393 6.46957 8.04321 7 8.04321H17C17.5304 8.04321 18.0391 7.8325 18.4142 7.45742C18.7893 7.08235 19 6.57364 19 6.04321C19 5.51279 18.7893 5.00408 18.4142 4.62901C18.0391 4.25393 17.5304 4.04321 17 4.04321H7C5.34315 4.04321 4 5.38636 4 7.04321V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        default:
          return (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
            </svg>
          );
      }
    };

    return (
      <div className="service-icon-svg">
        {getIcon()}
      </div>
    );
  };

  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">We build digital experiences that matter</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <ServiceIcon icon={service.icon} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;