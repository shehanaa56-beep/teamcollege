import React, { useState } from 'react';
import axios from 'axios';

const Career = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resume: null,
    message: '',
  });

  const [selectedPosition, setSelectedPosition] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'resume') {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login to apply for jobs.');
        return;
      }

      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('position', selectedPosition.title);
      formDataToSend.append('message', formData.message);
      if (formData.resume) {
        formDataToSend.append('resume', formData.resume);
      }

      await axios.post('http://localhost:5000/api/job-applications', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`,
        },
      });

      alert('Application submitted successfully!');
      setFormData({ name: '', email: '', resume: null, message: '' });
      setShowApplicationForm(false);
      setSelectedPosition(null);
    } catch (error) {
      console.error('Error submitting application:', error);
      if (error.response?.status === 401) {
        alert('Please login to apply for jobs.');
      } else {
        alert('Error submitting application. Please try again.');
      }
    }
  };

  const positions = [
    {
      title: 'Team Building Facilitator',
      desc: 'Lead engaging team-building workshops and activities for corporate clients. Experience in psychology-driven facilitation preferred.',
      type: 'Full-time',
      location: 'Remote/Hybrid',
      color: '#84fab0',
      requirements: ['2+ years facilitation experience', 'Psychology background', 'Strong communication skills']
    },
    {
      title: 'Corporate Trainer',
      desc: 'Design and deliver training programs focused on leadership development, employee engagement, and organizational change.',
      type: 'Full-time',
      location: 'On-site',
      color: '#8fd3f4',
      requirements: ['Training certification', 'Corporate experience', 'Program development skills']
    },
    {
      title: 'HR Consultant',
      desc: 'Provide strategic HR consulting services including diversity initiatives, employee engagement surveys, and change management.',
      type: 'Contract',
      location: 'Remote',
      color: '#ff6b9d',
      requirements: ['HR certification', 'Consulting experience', 'Data analysis skills']
    },
    {
      title: 'Event Coordinator',
      desc: 'Plan and execute corporate team-building events, both virtual and in-person, ensuring seamless logistics and participant satisfaction.',
      type: 'Full-time',
      location: 'Hybrid',
      color: '#ffd93d',
      requirements: ['Event planning experience', 'Project management', 'Client relations']
    },
    {
      title: 'Content Creator',
      desc: 'Develop engaging content for team-building programs, including workshop materials, digital resources, and marketing collateral.',
      type: 'Part-time',
      location: 'Remote',
      color: '#a8e6cf',
      requirements: ['Content creation experience', 'Creative writing', 'Design skills']
    },
    {
      title: 'Business Development Manager',
      desc: 'Drive business growth by identifying new corporate clients, building relationships, and expanding our service offerings.',
      type: 'Full-time',
      location: 'On-site',
      color: '#ffb3ba',
      requirements: ['Sales experience', 'Corporate networking', 'Business development']
    },
  ];

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      minHeight: '100vh',
      padding: '2rem 0'
    }}>

      {/* HERO SECTION */}
      <div className="career-header" style={{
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
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 20%, rgba(132, 250, 176, 0.2) 0%, transparent 50%)',
          animation: 'pulse 4s ease-in-out infinite'
        }}></div>

        <h1 className="career-title" style={{
          fontSize: '4rem',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '1rem',
          background: 'linear-gradient(45deg, #84fab0, #8fd3f4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          position: 'relative',
          zIndex: 2
        }}>
          Join Our Team
        </h1>

        <p className="career-description" style={{
          fontSize: '1.4rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          Shape the future of corporate team building. We're looking for passionate professionals who believe in the power of collaboration and human connection.
        </p>
      </div>

      {/* OPEN POSITIONS */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2rem',
        marginBottom: '4rem'
      }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '3rem',
          fontWeight: '700',
          background: 'linear-gradient(45deg, #84fab0, #8fd3f4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Open Positions
        </h2>

        {/* FIXED RESPONSIVE GRID */}
        <div
          className="positions-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '2rem'
          }}
        >
          {positions.map((position, index) => (
            <div
              className="position-card"
              key={index}
              style={{
                background: `linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.6))`,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 50px ${position.color}20`,
                transition: 'all 0.4s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Card Header */}
              <h3 style={{ color: position.color, fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                {position.title}
              </h3>

              <div style={{ display: 'flex', gap: '1rem', color: 'rgba(255,255,255,0.7)' }}>
                <span>📍 {position.location}</span>
                <span>⏰ {position.type}</span>
              </div>

              <p style={{ color: '#ddd', marginTop: '1rem' }}>{position.desc}</p>

              <h4 style={{ color: position.color, marginTop: '1.2rem' }}>Key Requirements:</h4>
              <ul style={{ color: '#eee', paddingLeft: '1rem' }}>
                {position.requirements.map((req, i) => (
                  <li key={i}>✓ {req}</li>
                ))}
              </ul>

              <button
                style={{
                  marginTop: '1.5rem',
                  width: '100%',
                  borderRadius: '50px',
                  padding: '1rem',
                  border: `2px solid ${position.color}`,
                  color: position.color,
                  background: `${position.color}20`,
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  setSelectedPosition(position);
                  setShowApplicationForm(true);
                }}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* APPLICATION MODAL */}
      {showApplicationForm && selectedPosition && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          zIndex: 9999
        }}>
          <div style={{
            background: 'rgba(26,26,46,0.95)',
            padding: '3rem',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '600px',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <button
              onClick={() => {
                setShowApplicationForm(false);
                setSelectedPosition(null);
              }}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                fontSize: '2rem',
                color: '#fff',
                cursor: 'pointer'
              }}
            >
              ×
            </button>

            <h2 style={{ color: selectedPosition.color, textAlign: 'center' }}>
              Apply for {selectedPosition.title}
            </h2>

            <form onSubmit={handleSubmit} style={{ marginTop: '2rem', display: 'grid', gap: '1rem' }}>
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Full Name"
                required
                onChange={handleChange}
                style={{
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff'
                }}
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Email"
                required
                onChange={handleChange}
                style={{
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff'
                }}
              />

              <label style={{ color: selectedPosition.color, cursor: 'pointer' }}>
                📎 Upload Resume
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleChange}
                  style={{ display: 'none' }}
                />
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Message"
                style={{
                  padding: '1rem',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  minHeight: '120px'
                }}
              />

              <button
                type="submit"
                style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  borderRadius: '50px',
                  border: 'none',
                  background: selectedPosition.color,
                  color: '#000',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* RESPONSIVE FIX STYLES */}
      <style jsx>{`
        @media (max-width: 900px) {
          .positions-grid {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
          }
        }

        @media (max-width: 600px) {
          .positions-grid {
            grid-template-columns: 1fr !important;
            gap: 1.2rem !important;
          }

          .position-card {
            padding: 1.2rem !important;
          }
        }

        @media (max-width: 480px) {
          .positions-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            padding: 0 0.5rem !important;
          }

          .position-card {
            padding: 1rem !important;
            border-radius: 16px !important;
          }
        }
      `}</style>

    </div>
  );
};

export default Career;
