import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>
            Reduce Disruptions And <br /> Safeguard Data
          </h1>
          <button className="cta-btn">
            ▶ View in Action
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;