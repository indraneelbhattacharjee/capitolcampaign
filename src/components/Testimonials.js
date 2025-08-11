import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Capitol Campaigns delivered exceptional results for our campaign. Their strategic approach and creative messaging helped us secure victory in a highly competitive race.",
      author: "Sarah Johnson",
      position: "State Senate Candidate"
    },
    {
      quote: "The team at Capitol Campaigns is unmatched in their dedication and expertise. They provided honest counsel and delivered results that exceeded our expectations.",
      author: "Michael Chen",
      position: "Mayoral Campaign Manager"
    },
    {
      quote: "Their grassroots organizing and neighborhood support strategies were instrumental in building the coalition we needed to win. Highly recommended!",
      author: "Lisa Rodriguez",
      position: "City Council Member"
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>What Our Clients Say</h2>
          <p>
            Talk to our clients. They will tell you that you simply won't find a more dedicated, 
            more creative and more cost effective firm than ours.
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <p>"{testimonial.quote}"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>{testimonial.author}</h4>
                  <span>{testimonial.position}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
