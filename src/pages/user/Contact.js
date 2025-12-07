import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact-messages', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message. Please try again.');
    }
  };

  const contactInfo = [
    {
      icon: '✉',
      label: 'Address',
      value: '123 Glass Street, Liquid City, LC 12345',
      color: '#84fab0'
    },
    {
      icon: '☎',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      color: '#8fd3f4'
    },
    {
      icon: '@️',
      label: 'Email',
      value: 'info@teamfusion.com',
      color: '#ff6b9d'
    },
  ];

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      minHeight: '100vh',
      padding: '2rem 0'
    }}>

      {/* Contact Hero Section */}
      <div className="contact-header" style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, rgba(132, 250, 176, 0.1), rgba(143, 211, 244, 0.1))',
        marginBottom: '4rem',
        borderRadius: '0 0 50px 50px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(circle at 30% 20%, rgba(132, 250, 176, 0.2) 0%, transparent 50%)',
          animation: 'pulse 4s ease-in-out infinite'
        }}></div>

        <h1 className="contact-title" style={{
          fontSize: '4rem',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '1rem',
          background: 'linear-gradient(45deg, #84fab0, #8fd3f4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>Get In Touch</h1>

        <p className="contact-description" style={{
          fontSize: '1.4rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          Ready to transform your team's potential? Let’s connect and explore how Team Fusion can help.
        </p>
      </div>

      {/* Contact Form & Info Grid */}
      <div
        className="contact-grid"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}
      >

        {/* Contact Form */}
        <div className="contact-form-card" style={{
          background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.6))',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '3rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%', left: '-50%',
            width: '200%', height: '200%',
            background: 'conic-gradient(from 0deg, transparent, rgba(132, 250, 176, 0.1), transparent)',
            animation: 'rotate 20s linear infinite',
            zIndex: -1
          }}></div>

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            background: 'linear-gradient(45deg, #84fab0, #8fd3f4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '2rem'
          }}>
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.5rem' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                padding: '1rem',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff'
              }}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                padding: '1rem',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff'
              }}
            />

            <textarea
              name="message"
              placeholder="Tell us about your team building needs..."
              value={formData.message}
              onChange={handleChange}
              rows="6"
              required
              style={{
                padding: '1rem',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                resize: 'vertical'
              }}
            />

            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #84fab0, #8fd3f4)',
                border: 'none',
                padding: '1.2rem',
                borderRadius: '50px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="contact-info-card" style={{
          background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.6))',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '3rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            background: 'linear-gradient(45deg, #ff6b9d, #ffd93d)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '2rem'
          }}>
            Contact Information
          </h2>

          <div style={{ display: 'grid', gap: '2rem' }}>
            {contactInfo.map((info, i) => (
              <div key={i} style={{
                background: `rgba(26,26,46,0.6)`,
                borderRadius: '15px',
                padding: '1.5rem',
                border: `1px solid ${info.color}40`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    fontSize: '2.5rem',
                    color: info.color
                  }}>{info.icon}</div>

                  <div>
                    <h3 style={{ color: info.color, marginBottom: '0.5rem' }}>{info.label}</h3>
                    <p style={{ color: '#fff' }}>{info.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* RESPONSIVE CSS */}
      <style jsx>{`
        @keyframes pulse { 0%,100%{opacity:.3;} 50%{opacity:.6;} }
        @keyframes rotate { 0%{transform:rotate(0deg);} 100%{transform:rotate(360deg);} }

        /* TABLET FIX */
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
          }
          .contact-form-card,
          .contact-info-card {
            padding: 2rem !important;
          }
        }

        /* MOBILE FIX */
        @media (max-width: 600px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            padding: 0 1rem !important;
            gap: 2rem !important;
          }
          .contact-form-card,
          .contact-info-card {
            padding: 1.5rem !important;
          }
          .contact-title {
            font-size: 2.5rem !important;
          }
          .contact-description {
            font-size: 1rem !important;
          }
        }

        /* SMALL PHONE FIX */
        @media (max-width: 420px) {
          .contact-grid {
            padding: 0 .5rem !important;
            gap: 1.2rem !important;
          }
          .contact-form-card,
          .contact-info-card {
            padding: 1.2rem !important;
          }
        }
      `}</style>

    </div>
  );
};

export default Contact;
