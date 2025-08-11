import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fas fa-bullhorn',
      title: 'Independent Expenditures',
      description: 'Eye-catching campaigns that get you noticed and drive voter engagement with strategic messaging and creative content.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Neighborhood Support',
      description: 'Secure grassroots support for your project through targeted community engagement and local advocacy campaigns.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Fundraising Strategy',
      description: 'Comprehensive fundraising campaigns designed to maximize donor engagement and financial support for your cause.'
    },
    {
      icon: 'fas fa-users',
      title: 'Voter Outreach',
      description: 'Strategic voter identification, registration, and mobilization efforts to build winning coalitions.'
    },
    {
      icon: 'fas fa-megaphone',
      title: 'Media Relations',
      description: 'Professional media strategy and public relations to amplify your message and build positive coverage.'
    },
    {
      icon: 'fas fa-cogs',
      title: 'Campaign Management',
      description: 'End-to-end campaign management from strategy development to election day operations and beyond.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive campaign solutions tailored to your success</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
