import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaInfoCircle, FaShoppingBag, FaHeart, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'About', path: '/about', icon: <FaInfoCircle /> },
    { name: 'Shop', path: '/shop', icon: <FaShoppingBag /> },
    { name : 'Contact', path: '/contact'},

  ];

  return (
    <nav className="navbar-unique">
      <div className="nav-blur-bg"></div>
      <div className="nav-container">
        
        {/* Logo with Shading Effect */}
        <Link to="/" className="nav-logo">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            className="logo-wrapper"
          >
            <span className="logo-v">V</span>ERMAJI
            <span className="logo-dot"></span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link to={item.path} className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}>
                <span className="nav-icon">{item.icon}</span>
                <span className="link-text">{item.name}</span>
                
                {/* Magnetic Sliding Indicator */}
                {location.pathname === item.path && (
                  <motion.div 
                    layoutId="nav-indicator" 
                    className="nav-indicator"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Action Icons */}
        <div className="nav-right">
          <motion.div whileHover={{ scale: 1.2 }} className="wishlist-btn">
            <FaHeart />
            <span className="count-pulse">0</span>
          </motion.div>
          
          {/* Mobile Toggle */}
          <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mobile-menu"
          >
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} onClick={() => setIsOpen(false)}>
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;