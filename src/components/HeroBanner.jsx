import React from 'react';
import './HeroBanner.css';

function HeroBanner() {
  return (
    <section className="hero-banner-section">
      <div className="hero-content">
        {/* Added a class for targeted styling */}
        <h1 className="h1-offset">Let's Secure Together</h1> 
        <h1>Contact Us for Firewall Solutions</h1>
        <p>Connect with us to explore how Asif Firewall can secure your digital world. We're here to help!</p>
        <button className="contact-button">
          <span className="arrow-icon">→</span>
        </button>
      </div>
    </section>
  );
}

export default HeroBanner;