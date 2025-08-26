import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>CAR-go</h3>
            <p>Delivering excellence across India with speed, security, and reliability since 2025.</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#tracking">Tracking</a></li>
              <li><Link to="/book-shipment">Book Shipment</Link></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul className="footer-links">
              <li><a href="#services">National Delivery</a></li>
              <li><a href="#services">International Shipping</a></li>
              <li><a href="#services">Express Delivery</a></li>
              <li><Link to="/contact">Freight Services</Link></li>
              <li><Link to="/contact">Custom Solutions</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li><i className="fas fa-map-marker-alt"></i> Mumbai: 123 Delivery St, Mumbai, MH</li>
              <li><i className="fas fa-map-marker-alt"></i> Nagpur: 456 Courier Rd, Nagpur, MH</li>
              <li><i className="fas fa-phone"></i> +91 800 555 1234</li>
              <li><i className="fas fa-envelope"></i> <Link to="/contact">info@car-go.com</Link></li>
              <li><i className="fas fa-clock"></i> Mon-Fri: 8AM - 8PM</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 CAR-go Courier Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer