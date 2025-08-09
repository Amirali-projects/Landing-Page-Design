import React from 'react';
import { FaUser, FaSearch, FaShieldAlt, FaBell, FaTh, FaChartBar } from 'react-icons/fa';
import './JobFinder.css';

const JobFinder = () => {
  return (
    <div className="job-finder-section">
      <div className="content-container">
        <p className="subtitle">Job Finder</p>
        <h1 className="main-title">Find the Right Locum Job in Seconds</h1>
        <p className="description">
          Comprehensive features designed for professional healthcare staffing
        </p>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="icon-container">
              <FaUser />
            </div>
            <h3>Comprehensive Profiles</h3>
            <p>
              Advanced profile management with specialty verification and license tracking, and professional documentation
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-container">
              <FaSearch />
            </div>
            <h3>Intelligent Matching</h3>
            <p>
              AI-powered job matching based on specialty, location, experience, and professional preferences
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-container">
              <FaShieldAlt />
            </div>
            <h3>Secure Verification</h3>
            <p>
              Multi-layer verification system including credentials, licenses, and professional references
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-container">
              <FaBell />
            </div>
            <h3>Real-time Updates</h3>
            <p>
              Instant notifications for new opportunities, application status, and important communications
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-container">
              <FaTh />
            </div>
            <h3>Application Management</h3>
            <p>
              Complete application tracking with status updates, communication history, and document management
            </p>
          </div>
          <div className="feature-card">
            <div className="icon-container">
              <FaChartBar />
            </div>
            <h3>Analytics Dashboard</h3>
            <p className='paragraph'>
              Comprehensive reporting and insights for administrators with performance metrics and trends
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobFinder;
