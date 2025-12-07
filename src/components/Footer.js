import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Background Pattern */}
      <div className="footer-background"></div>

      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="company-info">
            <h3>Team Fusion</h3>
            <p>
              Transforming workplace dynamics through innovative team-building solutions and psychology-based approaches.
            </p>
            <div className="social-icons">
              <a href="https://www.instagram.com" onMouseEnter={(e) => e.target.style.color = '#8fd3f4'} onMouseLeave={(e) => e.target.style.color = '#84fab0'}>🅾</a>
              <a href="https://wa.me/1234567890" onMouseEnter={(e) => e.target.style.color = '#8fd3f4'} onMouseLeave={(e) => e.target.style.color = '#84fab0'}>✆</a>
              <a href="#" onMouseEnter={(e) => e.target.style.color = '#8fd3f4'} onMouseLeave={(e) => e.target.style.color = '#84fab0'}></a>
              <a href="#" onMouseEnter={(e) => e.target.style.color = '#8fd3f4'} onMouseLeave={(e) => e.target.style.color = '#84fab0'}></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="quick-links">
            <h4>Quick Links</h4>
            <ul>
              {['Home', 'Services', 'Packages', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`/${link.toLowerCase()}`} onMouseEnter={(e) => e.target.style.color = '#84fab0'} onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="services">
            <h4>Our Services</h4>
            <ul>
              {['Team Building', 'Leadership Development', 'Employee Engagement', 'Change Management'].map((service) => (
                <li key={service}>
                  <a href="/services" onMouseEnter={(e) => e.target.style.color = '#8fd3f4'} onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <h4>Contact Us</h4>
            <div>
              <p>✉︎ info@teamfusion.com</p>
              <p>✆ +1 (555) 123-4567</p>
              <p>⚲ 123 Business Ave, Suite 100<br />Corporate City, CC 12345</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; 2024 Team Fusion. All rights reserved. |@shehana</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
