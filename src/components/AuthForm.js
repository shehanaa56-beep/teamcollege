import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthForm = ({ mode = 'login', onSubmit }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: mode === 'signup' ? '' : undefined,
  });
  const [isSignup, setIsSignup] = useState(mode === 'signup');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock validation
    if (formData.email && formData.password) {
      if (onSubmit) {
        onSubmit(isSignup ? 'user' : 'user'); // Default to user; admin could be separate
      }
      navigate(isSignup ? '/home' : '/home'); // Redirect to home after login
    } else {
      alert('Please fill in all fields');
    }
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    setFormData({
      email: '',
      password: '',
      name: isSignup ? '' : undefined,
    });
  };

  return (
    <form className="glass-form" onSubmit={handleSubmit}>
      <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>
      {isSignup && (
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name || ''}
          onChange={handleChange}
          required
        />
      )}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <button type="submit" className="glass-button" style={{ width: '100%', marginBottom: '1rem' }}>
        {isSignup ? 'Sign Up' : 'Login'}
      </button>
      <p className="auth-toggle">
        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" onClick={toggleMode} className="auth-toggle-button">
          {isSignup ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </form>
  );
};

export default AuthForm;
