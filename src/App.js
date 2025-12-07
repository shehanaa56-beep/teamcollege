import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Imports for components and pages
import UserNav from './components/UserNav';
import AdminSidebar from './components/AdminSidebar';
import Footer from './components/Footer';
import LoginSignup from './pages/user/LoginSignup';
import Home from './pages/user/Home';
import Services from './pages/user/Services';
import Career from './pages/user/Career';
import Contact from './pages/user/Contact';
import Packages from './pages/user/Packages';
import Blog from './pages/user/Blog';
import Book from './pages/user/Book';
import Dashboard from './pages/admin/Dashboard';
import ManageServices from './pages/admin/ManageServices';
import ManageCareers from './pages/admin/ManageCareers';
import ManageBlogs from './pages/admin/ManageBlogs';
import AdminMessages from './pages/admin/AdminMessages';
import Reports from './pages/admin/Reports';
import AdminCalendar from "./pages/AdminCalendar";
import EquipmentDetails from "./pages/EquipmentDetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(''); // 'user' or 'admin'
  const [user, setUser] = useState(null);

  const handleLogin = (role, userData) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('');
    setUser(null);
    localStorage.removeItem('token');
  };

  // Conditional Navigation Component
  const Navigation = () => {
    if (userRole === 'admin') {
      return <AdminSidebar onLogout={handleLogout} />;
    }
    return <UserNav />;
  };

  return (
    <Router>
      <div className="App">
        <Navigation />
        <main style={{ marginTop: '80px', padding: '2rem' }}> {/* Offset for fixed nav */}
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/login" element={<LoginSignup onLogin={handleLogin} />} />
            {/* User Routes - Not Protected */}
            <Route path="/home" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/blog" element={<Blog />} />
          <Route path="/book" element={<Book />} />
          {/* Admin Routes - Protected */}
          <Route path="/admin/dashboard" element={isLoggedIn && userRole === 'admin' ? <Dashboard /> : <Navigate to="/login" replace />} />
          <Route path="/admin/manage-services" element={isLoggedIn && userRole === 'admin' ? <ManageServices /> : <Navigate to="/login" replace />} />
          <Route path="/admin/manage-careers" element={isLoggedIn && userRole === 'admin' ? <ManageCareers /> : <Navigate to="/login" replace />} />
          <Route path="/admin/manage-blogs" element={isLoggedIn && userRole === 'admin' ? <ManageBlogs /> : <Navigate to="/login" replace />} />
          <Route path="/admin/admin-messages" element={isLoggedIn && userRole === 'admin' ? <AdminMessages /> : <Navigate to="/login" replace />} />
          <Route path="/admin/reports" element={isLoggedIn && userRole === 'admin' ? <Reports /> : <Navigate to="/login" replace />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
          <Route path="/admin/calendar" element={<AdminCalendar />} />
          <Route path="/equipment-details" element={<EquipmentDetails />} />

          </Routes>
        </main>
        {userRole !== 'admin' && <Footer />}
      </div>
    </Router>
  );
}
export default App;