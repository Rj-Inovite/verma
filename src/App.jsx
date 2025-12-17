import React from 'react';
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import About from './components/about.jsx';
import Home from './components/home.jsx';
import Shop from './components/shop.jsx';
import './components/shop.css';
//import Contact from './components/contact.html';
import Login from './components/login.jsx';
import Footer from './components/footer.jsx';
import Contact from './components/contact.jsx';




function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
         <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />



         <Route path="/login" element={<Login />} />    {/* <-- login route */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
