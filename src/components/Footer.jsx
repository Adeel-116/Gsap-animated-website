import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">CoolComfort HVAC</h3>
            <p className="footer-text">
              Your trusted partner for all heating, cooling, and ventilation needs. 
              Serving the community with excellence since 2003.
            </p>
          </div>
          <div className="footer-section">
            <h3 className="footer-title">Quick Links</h3>
            <a href="#services" className="footer-link">Services</a>
            <a href="#about" className="footer-link">About Us</a>
            <a href="#contact" className="footer-link">Contact</a>
            <a href="#" className="footer-link">Careers</a>
          </div>
          <div className="footer-section">
            <h3 className="footer-title">Contact Us</h3>
            <p className="footer-text">
              📞 (555) 012-3456<br/>
              ✉️ info@coolcomfort.com<br/>
              📍 123 Main Street<br/>
              Your City, ST 12345
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">
            © 2024 CoolComfort HVAC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
