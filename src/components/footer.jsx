import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaWhatsapp, FaGoogle, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      {/* Decorative Wave Top */}
      <div className="footer-wave">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Info */}
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="footer-logo">VERMJI<span>.</span></h2>
            <p>Bringing the crunch of tradition to your doorstep. Authentic snacks made with premium ingredients and love.</p>
            <div className="social-links">
              <motion.a whileHover={{ y: -5 }} href="https://instagram.com/yourlink" target="_blank" rel="noreferrer" className="social-icon insta"><FaInstagram /></motion.a>
              <motion.a whileHover={{ y: -5 }} href="https://facebook.com/yourlink" target="_blank" rel="noreferrer" className="social-icon fb"><FaFacebookF /></motion.a>
              <motion.a whileHover={{ y: -5 }} href="https://wa.me/yourphonenumber" target="_blank" rel="noreferrer" className="social-icon wa"><FaWhatsapp /></motion.a>
              <motion.a whileHover={{ y: -5 }} href="https://google.com" target="_blank" rel="noreferrer" className="social-icon go"><FaGoogle /></motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/shop">Shop</a></li>
              <li><a href="/about">Our Story</a></li>
              <li><a href="/wishlist">Wishlist</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <div className="contact-item">
              <FaMapMarkerAlt className="c-icon" />
              <span>123 Snack Avenue, Food City, India</span>
            </div>
            <div className="contact-item">
              <FaPhoneAlt className="c-icon" />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <FaEnvelope className="c-icon" />
              <span>hello@vermji.com</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Vermji Snacks. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;