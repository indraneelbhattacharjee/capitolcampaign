import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Capitol Campaigns</h3>
            <p>
              Dedicated to building winning campaigns and advancing progressive causes 
              through strategic political fundraising and campaign services.
            </p>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Independent Expenditures</a></li>
              <li><a href="#services">Neighborhood Support</a></li>
              <li><a href="#services">Fundraising Strategy</a></li>
              <li><a href="#services">Campaign Management</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li><i className="fas fa-phone"></i> (555) 123-4567</li>
              <li><i className="fas fa-envelope"></i> info@capitolcampaigns.com</li>
              <li><i className="fas fa-map-marker-alt"></i> Sacramento, CA</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a 
                href="https://www.linkedin.com/company/capitol-campaigns/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link linkedin"
              >
                <i className="fab fa-linkedin"></i>
                <span>Follow on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Capitol Campaigns. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
