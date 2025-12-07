import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminSidebar = ({ onLogout }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="admin-nav">
      <div className="nav-brand">
        <h2>Admin Panel</h2>
      </div>
      <button className="hamburger" onClick={toggleMenu}>
        ☰
      </button>
      <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
        <Link to="/admin/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
        <Link to="/admin/manage-careers" onClick={() => setIsMenuOpen(false)}>Manage Careers</Link>
        <Link to="/admin/manage-blogs" onClick={() => setIsMenuOpen(false)}>Manage Blogs</Link>
        <Link to="/admin/admin-messages" onClick={() => setIsMenuOpen(false)}>Admin Messages</Link>
        <Link to="/admin/reports" onClick={() => setIsMenuOpen(false)}>Reports</Link>
        <button className="glass-button" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>Logout</button>
      </div>
    </nav>
  );
};

export default AdminSidebar;
