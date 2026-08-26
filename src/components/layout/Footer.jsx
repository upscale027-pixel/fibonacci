import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Globe, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="footer-topography"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <GraduationCap className="logo-icon" size={32} />
              <span className="logo-text">Fibonacci <span className="text-gradient">Institute</span></span>
            </Link>
            <p className="footer-desc">
              Empowering the next generation of innovators and leaders through world-class education, cutting-edge facilities, and a commitment to excellence.
            </p>
            <div className="social-links">
              <a href="#" className="social-link"><Globe size={20} /></a>
              <a href="#" className="social-link"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/study-material">Study Material</Link></li>
              <li><Link to="/test-series">Test Series</Link></li>
              <li><Link to="/faculties">Faculties</Link></li>
              <li><Link to="/achievements">Achievements</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Support</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/student-portal">Student Portal</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact Info</h4>
            <ul className="contact-info-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>123 Innovation Drive, Tech City, TC 10010</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>info@fibonacci-institute.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Fibonacci Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
