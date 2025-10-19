import React from 'react';
import './LegalPage.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last Updated: October 20, 2025</p>
        
        <section className="legal-section">
          <h2>Introduction</h2>
          <p>
            Tripod Developers ("we," "our," or "us") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your 
            information when you visit our website tripoddevelopers.com or use our services.
          </p>
        </section>

        <section className="legal-section">
          <h2>Information We Collect</h2>
          <h3>Personal Information</h3>
          <p>
            We may collect personally identifiable information, such as your name, email address, 
            phone number, and company details when you voluntarily submit them to us.
          </p>
          
          <h3>Usage Data</h3>
          <p>
            We may also collect information that your browser sends whenever you visit our website 
            ("Usage Data"). This Usage Data may include information such as your computer's Internet 
            Protocol address, browser type, browser version, the pages of our website that you visit, 
            the time and date of your visit, the time spent on those pages, and other diagnostic data.
          </p>
        </section>

        <section className="legal-section">
          <h2>Use of Your Information</h2>
          <p>We may use the information we collect in the following ways:</p>
          <ul>
            <li>To provide, maintain, and improve our services</li>
            <li>To communicate with you, including responding to your inquiries</li>
            <li>To send you technical notices, updates, and support messages</li>
            <li>To monitor and analyze usage and trends to improve your experience</li>
            <li>To detect, prevent, and address technical issues</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Disclosure of Your Information</h2>
          <p>We may share your information in the following situations:</p>
          <ul>
            <li>With service providers to monitor and analyze the use of our service</li>
            <li>For business transfers, if we are involved in a merger or acquisition</li>
            <li>With your consent, we may disclose your personal information for any other purpose</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Security of Your Information</h2>
          <p>
            We use administrative, technical, and physical security measures to protect your 
            personal information. While we have taken reasonable steps to secure the personal 
            information you provide to us, please be aware that despite our efforts, no security 
            measures are perfect or impenetrable.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
            <br />
            Email: privacy@tripoddevelopers.com
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;