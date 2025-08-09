import React from "react";
import "./HeroSection.css";
import background from "../../assets/background.jpg";

const HeroSection = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `linear-gradient(rgba(0, 82, 128, 0.7), rgba(0, 82, 128, 0.7)), url(${background})` }}
    >
      <div className="container hero-content">
        <h1>Professional Healthcare <span>Staffing Solutions</span></h1>
        <p>
          Connect qualified healthcare professionals with premier medical
          facilities through our secure, professional platform designed for
          excellence in locum tenens placement.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Hire Providers</button>
          <button className="btn-outline">Join Provider Network</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
