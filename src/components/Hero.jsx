import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Your Comfort is Our Priority
            </h1>
            <p className="hero-subtitle">
              Professional heating, cooling, and ventilation services for residential and commercial properties. Available 24/7 for emergency repairs.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="primary-button">Schedule Service</a>
              <a href="tel:555-0123" className="secondary-button">Call: (555) 012-3456</a>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://placehold.co/600x400/2563eb/ffffff?text=HVAC+Technician" 
              alt="HVAC Professional"
              className="image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;