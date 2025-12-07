import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserNav = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogin = () => {
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="glass-nav">
      <div className="nav-brand">
        <img src="/images/tf.png" alt="App Logo" className="app-logo" />
      </div>
      <button className="hamburger" onClick={toggleMenu}>
        ☰
      </button>
      <ul className={isMenuOpen ? 'nav-menu open' : 'nav-menu'}>
        <li><Link to="/home" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
        <li><Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link></li>
        <li><Link to="/career" onClick={() => setIsMenuOpen(false)}>Career</Link></li>
        <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
        <li><Link to="/packages" onClick={() => setIsMenuOpen(false)}>Packages</Link></li>
        <li><Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
        <li><Link to="/book" onClick={() => setIsMenuOpen(false)}>Book</Link></li>
        <li><button className="glass-button" onClick={() => { handleLogin(); setIsMenuOpen(false); }} style={{ marginLeft: '1rem' }}>Login</button></li>
      </ul>
    </nav>
  );
};

export default UserNav;
