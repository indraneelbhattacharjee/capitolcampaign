import React from 'react';

const About = () => {
  const values = [
    {
      icon: 'fas fa-heart',
      title: 'Passionate',
      description: 'We believe in your cause and fight for your success'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'Creative',
      description: 'Innovative strategies that set your campaign apart'
    },
    {
      icon: 'fas fa-dollar-sign',
      title: 'Cost-Effective',
      description: 'Maximum impact with smart resource allocation'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p className="about-lead">
              From day one we're all in - we are activists, and realists. 
              We have a point of view that keeps our compass pointed in the direction of progress.
            </p>
            <p>
              If we're working with you, it's because we're passionate about what you believe. 
              We don't just tell you what you want to hear. We are honest and tell you what you need to know to win.
            </p>
            <div className="about-values">
              {values.map((value, index) => (
                <div key={index} className="value-item">
                  <i className={value.icon}></i>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <div className="about-graphic">
              <i className="fas fa-flag"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
