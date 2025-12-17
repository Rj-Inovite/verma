import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaClock, FaMapMarkedAlt, FaPaperPlane, FaSmileBeam } from 'react-icons/fa';
import './contact.css';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [count, setCount] = useState(0);

  // Animated Counter for Happy Customers
  useEffect(() => {
    let start = 0;
    const end = 5000;
    if (start === end) return;

    let timer = setInterval(() => {
      start += 50;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you would send data to a backend here
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="contact-page"
    >
      {/* Banner Section */}
      <div className="contact-banner">
        <motion.h1 
          initial={{ y: 50 }} 
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          Get In Touch With Vermaji
        </motion.h1>
      </div>

      {/* Main Form Section */}
      <section className="contact-main">
        <div className="container">
          <motion.div 
            className="contact-grid"
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* Form */}
            <div className="form-wrapper">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <h2>Send us a Message</h2>
                    <div className="input-group">
                      <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="input-group">
                      <input type="email" placeholder="Your Email" required />
                    </div>
                    <div className="input-group">
                      <textarea placeholder="How can we help you?" rows="5" required></textarea>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="submit-btn"
                    >
                      <FaPaperPlane /> Send Message
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    className="success-msg"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <FaSmileBeam className="success-icon" />
                    <h3>Thank You!</h3>
                    <p>Your response has been recorded.</p>
                    <button onClick={() => setIsSubmitted(false)} className="reset-btn">Send Another</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Map Placeholder */}
            <div className="map-wrapper">
              <iframe 
                title="Vermji Office"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5620102020467!2d77.2273!3d28.6129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzQ2LjQiTiA3N8KwMTMnMzguMyJF!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '15px' }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats & Hours Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <motion.div 
            className="stat-card"
            whileInView={{ scale: [0.9, 1.1, 1] }}
          >
            <FaSmileBeam className="stat-icon" />
            <div className="stat-number">{count}+</div>
            <p>Happy Customers</p>
          </motion.div>

          <motion.div 
            className="stat-card yellow-card"
            whileInView={{ scale: [0.9, 1.1, 1] }}
          >
            <FaClock className="stat-icon" />
            <h3>Working Hours</h3>
            <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
            <p>Sunday: Closed</p>
          </motion.div>

          <motion.div 
            className="stat-card"
            whileInView={{ scale: [0.9, 1.1, 1] }}
          >
            <FaMapMarkedAlt className="stat-icon" />
            <h3>Main Outlet</h3>
            <p>123, Namkeen Street, Indore, MP</p>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contact;