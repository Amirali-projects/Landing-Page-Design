import React from 'react';
import './WorkflowSimplified.css';

const WorkflowSimplified = () => {
  return (
    <div className="workflow-section">
      <div className="content-container">
        <p className="subtitle">Workflow Simplified</p>
        <h1 className="main-title">Organize Staffing Workflow Without the Hassle</h1>
        <div className="main-content">
          <div className="image-container">
            {/* Using a placeholder image that looks like a meeting */}
            <img 
              src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=2940&auto=format&fit=crop" 
              alt="A group of people in a meeting" 
            />
          </div>
          <div className="text-and-features">
            <div className="text-content">
              <h2>Streamlined Workflow Management</h2>
              <p>
                Comprehensive dashboard providing real-time insights, application tracking, and seamless communication between all stakeholders in the healthcare staffing ecosystem.
              </p>
            </div>
            <div className="feature-boxes">
              <div className="feature-box">
                <span className="feature-value">24/7</span>
                <span className="feature-label">Support Available</span>
              </div>
              <div className="feature-box">
                <span className="feature-value">&lt;24hrs</span>
                <span className="feature-label">Response Time</span>
              </div>
              <div className="feature-box">
                <span className="feature-value">99.9%</span>
                <span className="feature-label">Uptime Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowSimplified;
