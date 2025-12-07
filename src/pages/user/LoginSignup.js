import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginSignup = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        // Login
        const response = await axios.post('http://localhost:5000/api/auth/login', {
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem('token', response.data.token);
        if (onLogin) {
          onLogin(response.data.user.role, response.data.user);
        }
        navigate(response.data.user.role === 'admin' ? '/admin/dashboard' : '/home');
      } else {
        // Signup
        const response = await axios.post('http://localhost:5000/api/auth/register', formData);

        localStorage.setItem('token', response.data.token);
        if (onLogin) {
          onLogin(response.data.user.role, response.data.user);
        }
        navigate('/home');
      }
    } catch (error) {
      setError(error.response?.data?.error || 'An error occurred');
    }
  };

  return (
    <div className="glass login-signup-container" style={{ maxWidth: '500px', margin: '100px auto', padding: '2rem' }}>
      <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      <form className="glass-form" onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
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
          {isLogin ? 'Login' : 'Sign Up'}
        </button>
      </form>
      <button
        onClick={() => setIsLogin(!isLogin)}
        style={{
          background: 'none',
          border: 'none',
          color: '#84fab0',
          cursor: 'pointer',
          textDecoration: 'underline'
        }}
      >
        {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
      </button>
    </div>
  );
};

export default LoginSignup;
