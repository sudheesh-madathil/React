import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-top">
        <div className="footer-col company-info">
          <h3>Company name</h3>
          <h4>Subscribe to Our Newsletter:</h4>
          <p>Receive Updates on Asif Firewall and Special Promotions!</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email here" />
            <button className="subscribe-footer-btn">Submit</button>
          </div>
        </div>

        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li>Email Protection</li>
            <li>Data Protection</li>
            <li>Cloud Security</li>
            <li>Network Security</li>
            <li>Application Protection</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>Managed Security Services</li>
            <li>Support Plan</li>
            <li>Incident Response</li>
            <li>Management Platform</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Solution</h4>
          <ul>
            <li>AI in Cybersecurity</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Get Help</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>About us</h4>
          <ul>
            <li>Company</li>
            <li>Blog</li>
            <li>News</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>©2024 Asif Firewall Ltd. All Rights Reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms and Conditions</a>
          <a href="#website">Website Terms & Conditions</a>
          <a href="#accessibility">Accessibility Statement</a>
          <a href="#cookie">Cookie Preferences</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;