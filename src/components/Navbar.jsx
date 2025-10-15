import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <nav className="nav-container">
        <div className="lang-switch">
          <span className="lang-icon">🌐</span> English
        </div>

        <ul className="nav-links">
          <li>Product</li>
          <li>Support</li>
          <li>Services</li>
          <li>Solution</li>
          <li>About Us</li>
          <li>Blog</li>
        </ul>
      </nav>

      <div className="breadcrumb">
        Home / Services / <span>Data Protection</span>
      </div>
    </header>
  );
};

export default Navbar;
