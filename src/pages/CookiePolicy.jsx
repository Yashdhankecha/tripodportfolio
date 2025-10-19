import React from 'react';
import './LegalPage.css';

const CookiePolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1>Cookie Policy</h1>
        <p className="last-updated">Last Updated: October 20, 2025</p>
        
        <section className="legal-section">
          <h2>What Are Cookies</h2>
          <p>
            Cookies are small text files that are placed on your computer or mobile device when 
            you visit a website. Cookies are widely used by website owners to make their websites 
            work, or to work more efficiently, as well as to provide reporting information.
          </p>
        </section>

        <section className="legal-section">
          <h2>How We Use Cookies</h2>
          <p>
            Tripod Developers uses cookies to enhance your experience on our website. We use both 
            session and persistent cookies for various purposes, including:
          </p>
          <ul>
            <li><strong>Essential Cookies:</strong> These cookies are necessary for the website to function properly.</li>
            <li><strong>Performance Cookies:</strong> These cookies help us understand how visitors interact with our website.</li>
            <li><strong>Functionality Cookies:</strong> These cookies allow the website to remember choices you make.</li>
            <li><strong>Targeting Cookies:</strong> These cookies are used to deliver relevant content to you.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Third-Party Cookies</h2>
          <p>
            In some special cases, we also use cookies provided by trusted third parties. The 
            following section details which third-party cookies you might encounter through our website:
          </p>
          <ul>
            <li>Google Analytics cookies for tracking website usage and performance</li>
            <li>Social media cookies for sharing content on social networks</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>Managing Cookies</h2>
          <p>
            You can control and/or delete cookies as you wish. You can delete all cookies that 
            are already on your computer and you can set most browsers to prevent them from being 
            placed. However, if you do this, you may have to manually adjust some preferences 
            every time you visit a site and some services and functionalities may not work.
          </p>
        </section>

        <section className="legal-section">
          <h2>Changes to This Cookie Policy</h2>
          <p>
            We may update our Cookie Policy from time to time. We will notify you of any changes 
            by posting the new Cookie Policy on this page and updating the "Last Updated" date.
          </p>
        </section>

        <section className="legal-section">
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Cookie Policy, please contact us at:
            <br />
            Email: privacy@tripoddevelopers.com
          </p>
        </section>
      </div>
    </div>
  );
};

export default CookiePolicy;