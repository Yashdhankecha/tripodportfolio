import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import TechnologyStack from './components/TechnologyStack';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import './App.css';

// Create a component that handles scrolling based on hash
const ScrollToSection = () => {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip scrolling on the first render to prevent automatic scrolling on page reload
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    
    // If we're on the main page and there's a hash, scroll to that section
    if (pathname === '/' && hash) {
      // Remove the # from the hash
      const sectionId = hash.substring(1);
      // Give some time for the page to render
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}>
      <div className="App">
        <ScrollToSection />
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Services />
              <Portfolio />
              <Process />
              <TechnologyStack />
              <Contact />
              <Footer />
            </>
          } />
          <Route path="/privacy-policy" element={
            <>
              <Navbar />
              <PrivacyPolicy />
              <Footer />
            </>
          } />
          <Route path="/terms-of-service" element={
            <>
              <Navbar />
              <TermsOfService />
              <Footer />
            </>
          } />
          <Route path="/cookie-policy" element={
            <>
              <Navbar />
              <CookiePolicy />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;