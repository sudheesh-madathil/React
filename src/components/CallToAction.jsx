import React from 'react';
import './CallToAction.css';

function CallToAction() {
  return (
    <section className="call-to-action-section">
      <div className="cta-content">
        <h2>Join Us For Security Insights, Threat Spotlights, And More.</h2>
        <p>Get the newest insights, research, and news sent directly to you.</p>
        <div className="subscribe-form">
          <label htmlFor="email-address">Email Address *</label>
          <div className="input-group">
            <input
              type="email"
              id="email-address"
              placeholder="exapmle@fnsharmail.com"
            />
            <button className="subscribe-button">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="cta-image">
        {/* Updated path usage assumption */}
        <img src="/OBJECTS.png" alt="Man with megaphone" /> 
      </div>
    </section>
  );
}

export default CallToAction;