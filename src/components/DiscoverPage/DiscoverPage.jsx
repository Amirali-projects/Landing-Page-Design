import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import './DiscoverPage.css'; // Make sure to link this CSS file

function DiscoverPage() {
  return (
    <div className="career-match-container">
      {/* Header Section */}
      <header className="career-match-header">
        <p className="career-match-subheading">Career Match</p>
        <h1 className="career-match-heading">Discover New Roles That Fit Your Journey</h1>
        <p className="career-match-description">Comprehensive features designed for professional healthcare staffing</p>
      </header>

      {/* Main Content - Feature Cards */}
      <main className="career-match-content">
        {/* Card 1: Healthcare Providers */}
        <div className="career-match-card">
          <img
            src="https://images.unsplash.com/photo-1666214277657-e60f05c40b04?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="A smiling male healthcare provider"
            className="card-image"
          />
          <div className="card-overlay">
            <h2 className="card-overlay-title">Healthcare Providers</h2>
            <p className="card-overlay-text">
              Build your profile, explore locum jobs, and manage applications effortlessly
            </p>
            <div className="card-arrow-icon"><BsArrowRight /></div>
          </div>
        </div>

        {/* Card 2: Healthcare Facilities */}
        <div className="career-match-card">
          <img
            src="https://images.unsplash.com/photo-1579684453423-f84349ef60b0?q=80&w=891&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="A modern hospital building"
            className="card-image"
          />
          <div className="card-overlay">
            <h2 className="card-overlay-title">Healthcare Facilities</h2>
            <p className="card-overlay-text">
              Post job listings, review candidates, and streamline your hiring process
            </p>
            <div className="card-arrow-icon"><BsArrowRight /></div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DiscoverPage;