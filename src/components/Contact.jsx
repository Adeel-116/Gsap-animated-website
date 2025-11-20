import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.service) {
      alert('Please fill in all required fields.');
      return;
    }
    alert('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get Your Free Quote</h2>
          <p className="section-subtitle">
            Fill out the form below and we'll get back to you within 24 hours
          </p>
        </div>
        <div className="contact-content">
          <div className="form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input"
                />
              </div>
            </div>
            <div className="form-group">
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="select"
              >
                <option value="">Select a Service</option>
                <option value="ac-repair">AC Repair</option>
                <option value="heating">Heating Service</option>
                <option value="installation">New Installation</option>
                <option value="maintenance">Maintenance</option>
                <option value="emergency">Emergency Service</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Tell us about your HVAC needs..."
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="textarea"
              />
            </div>
            <button onClick={handleSubmit} className="submit-button">
              Request Quote
            </button>
          </div>
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>(555) 012-3456</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <p>info@coolcomfort.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <strong>Address</strong>
                <p>123 Main Street<br/>Your City, ST 12345</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕒</span>
              <div>
                <strong>Business Hours</strong>
                <p>Mon-Fri: 7:00 AM - 7:00 PM<br/>
                Sat: 8:00 AM - 5:00 PM<br/>
                Emergency: 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;