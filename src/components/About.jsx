import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <img 
              src="https://placehold.co/500x600/1e40af/ffffff?text=Team+Photo" 
              alt="Our Team"
              className="image"
            />
          </div>
          <div className="about-text">
            <h2 className="about-title">Why Choose Us?</h2>
            <p className="about-description">
              With over 20 years of experience in the HVAC industry, we've built our reputation on quality workmanship, honest pricing, and exceptional customer service.
            </p>
            <div className="features">
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Licensed & Insured Technicians</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Upfront Pricing - No Hidden Fees</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Same-Day Service Available</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>100% Satisfaction Guarantee</span>
              </div>
              <div className="feature">
                <span className="checkmark">✓</span>
                <span>Flexible Financing Options</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;