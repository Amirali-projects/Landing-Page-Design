import React from 'react';
import { FaUserFriends, FaClock } from 'react-icons/fa';
import { MdSupportAgent } from 'react-icons/md';
import './WhyChoose.css'; // Make sure to link this CSS file

function WhyChoose() {
  return (
    <div className="landing-page-container">
      {/* Header Section */}
      <header className="header-section">
        <p className="sub-heading">Seamless Staffing</p>
        <h1 className="main-heading">Connecting healthcare pros with locum jobs easily.</h1>
      </header>

      {/* Main Content - Two Columns */}
      <main className="content-section">
        {/* Left Column - Image */}
        <div className="image-column">
          <img
            src="https://images.unsplash.com/photo-1606318313647-137d1f3b4d3c?q=80&w=877&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="A healthcare professional smiling in a hospital"
            className="hero-image"
          />
        </div>

        {/* Right Column - Card */}
        <div className="card-column">
          <div className="feature-card">
            <h2 className="card-title">Why Choose Tass Locums</h2>
            <p className="card-text">
              For over 15 years, MedConnect has been the trusted partner for healthcare professionals and medical facilities across the nation. Our commitment to excellence and personalized service sets us apart in the healthcare staffing industry.
            </p>

            {/* Feature List */}
            <ul className="feature-list">
              <li className="feature-item">
                <div className="icon-wrapper"><FaUserFriends /></div>
                <div className="item-content">
                  <h3 className="item-title">Rigorous Credentialing</h3>
                  <p className="item-description">
                    Comprehensive background checks and credential verification for all professionals
                  </p>
                </div>
              </li>
              <li className="feature-item">
                <div className="icon-wrapper"><MdSupportAgent /></div>
                <div className="item-content">
                  <h3 className="item-title">Dedicated Support</h3>
                  <p className="item-description">
                    Personal account managers available 24/7 for immediate assistance
                  </p>
                </div>
              </li>
              <li className="feature-item">
                <div className="icon-wrapper"><FaClock /></div>
                <div className="item-content">
                  <h3 className="item-title">Quick Placement</h3>
                  <p className="item-description">
                    Average placement time of less than 48 hours for urgent staffing needs
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default WhyChoose;