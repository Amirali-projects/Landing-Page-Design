import React from 'react';
import { FaYoutube, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-top-section">
        <div className="company-info">
          <h2 className="logo">Tass Locums</h2>
          <p className="company-description">
            The premier professional platform connecting qualified healthcare professionals with trusted medical facilities nationwide through secure, verified placement services.
          </p>
          <div className="social-media">
            <h3>Join Us</h3>
            <div className="social-icons">
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
        <div className="footer-links">
          <div className="link-column">
            <h4>For Providers</h4>
            <ul>
              <li><a href="#">Create Profile</a></li>
              <li><a href="#">Browse Opportunities</a></li>
              <li><a href="#">Career Resources</a></li>
              <li><a href="#">Success Stories</a></li>
            </ul>
          </div>
          <div className="link-column">
            <h4>For Employers</h4>
            <ul>
              <li><a href="#">Post Positions</a></li>
              <li><a href="#">Find Talent</a></li>
              <li><a href="#">Facility Dashboard</a></li>
              <li><a href="#">Staffing Solutions</a></li>
            </ul>
          </div>
          <div className="link-column">
            <h4>About Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact Support</a></li>
              <li><a href="#">Help Center</a></li>
            </ul>
          </div>
        </div>
      </div>
      <hr className="footer-divider" />
      <div className="footer-bottom-section">
        <p className="copyright">
          © 2024 LocumConnect. Professional Healthcare Staffing Platform. All rights reserved.
        </p>
        <div className="legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
