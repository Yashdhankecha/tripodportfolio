import React from 'react';
import './LegalPage.css';

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1>Terms of Service</h1>
        <p className="last-updated">Last Updated: October 20, 2025</p>
        
        <section className="legal-section">
          <h2>Introduction</h2>
          <p>
            Welcome to Tripod Developers. These Terms of Service ("Terms") govern your access to 
            and use of our website and services. By accessing or using our website and services, 
            you agree to be bound by these Terms and our Privacy Policy.
          </p>
        </section>

        <section className="legal-section">
          <h2>Services</h2>
          <p>
            Tripod Developers provides software development, web development, mobile application 
            development, and related consulting services. Our services are subject to these Terms 
            and any additional terms that may apply to specific services.
          </p>
        </section>

        <section className="legal-section">
          <h2>Use of Services</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use our services for any illegal or unauthorized purpose</li>
            <li>Interfere with or disrupt the integrity or performance of our services</li>
            <li>Attempt to gain unauthorized access to our systems or networks</li>
            <li>Copy, modify, or distribute our content without permission</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Intellectual Property</h2>
          <p>
            All content, features, and functionality on our website, including but not limited to 
            text, graphics, logos, icons, images, audio clips, digital downloads, data compilations, 
            and software, are the exclusive property of Tripod Developers or its licensors and are 
            protected by international copyright laws.
          </p>
        </section>

        <section className="legal-section">
          <h2>Limitation of Liability</h2>
          <p>
            In no event shall Tripod Developers, nor its directors, employees, partners, agents, 
            suppliers, or affiliates, be liable for any indirect, incidental, special, consequential 
            or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
            or other intangible losses, resulting from your access to or use of or inability to 
            access or use the service.
          </p>
        </section>

        <section className="legal-section">
          <h2>Changes to Terms</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any 
            time. If a revision is material, we will provide at least 30 days' notice prior to any 
            new terms taking effect. What constitutes a material change will be determined at our 
            sole discretion.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at:
            <br />
            Email: legal@tripoddevelopers.com
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;