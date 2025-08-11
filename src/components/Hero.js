import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Winning Campaigns, Building Progress</h1>
          <p className="hero-subtitle">
            Capitol Campaigns provides comprehensive political fundraising and campaign services. 
            From eye-catching Independent Expenditures to securing neighborhood support, 
            we're your dedicated partner for electoral success.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get Started</a>
            <a href="#services" className="btn btn-secondary">Our Services</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <div className="ballot-box">
              <i className="fas fa-vote-yea"></i>
              <div className="flying-check">
                <i className="fas fa-check"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
