import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '❄️',
      title: 'Air Conditioning',
      description: 'Expert AC installation, repair, and maintenance to keep you cool all summer long.'
    },
    {
      icon: '🔥',
      title: 'Heating Systems',
      description: 'Reliable heating solutions including furnace repair, installation, and tune-ups.'
    },
    {
      icon: '🌬️',
      title: 'Ventilation',
      description: 'Improve air quality with professional ventilation system services and upgrades.'
    },
    {
      icon: '🔧',
      title: 'Maintenance',
      description: 'Regular maintenance plans to keep your HVAC system running efficiently year-round.'
    },
    {
      icon: '⚡',
      title: 'Emergency Service',
      description: '24/7 emergency repairs when you need us most. Fast response guaranteed.'
    },
    {
      icon: '💰',
      title: 'Energy Efficiency',
      description: 'Upgrade to energy-efficient systems and save on your utility bills.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive HVAC solutions for your home or business
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
