import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import Chatbot from '../../components/Chatbot';

const Home = () => {
  const navigate = useNavigate();

  const cards = [
    { title: 'Team Building Workshops', desc: 'Interactive sessions designed to strengthen team dynamics and collaboration.' },
    { title: 'Corporate Events', desc: 'Memorable events that boost morale and create lasting company culture.' },
    { title: 'Skill Development Programs', desc: 'Tailored training programs to enhance employee skills and productivity.' },
  ];

  const galleryImages = [
    { src: '/images/t11.jpg', label: 'Corporate Events' },
    { src: '/images/t13.jpg', label: 'Skill Development' },
    { src: '/images/t14.jpg', label: 'Company Programs' },
    { src: '/images/t11.jpg', label: 'Team Building' },
    { src: '/images/t13.jpg', label: 'Workshops' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Team Fusion</h1>
          </div>
          <div className="hero-visual">
            <div className="hero-shape shape-1"></div>
            <div className="hero-shape shape-2"></div>
            <div className="hero-shape shape-3"></div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-us-section">
        <div className="about-us-container">
          <h2 className="about-us-title">About Us</h2>
          <h3 className="about-us-subtitle">Transforming Workplace Dynamics</h3>
          <p className="about-us-description">
            Team Fusion is a leading provider of innovative team-building solutions, dedicated to fostering stronger, more cohesive work environments. Our psychology-based approach ensures that every activity is designed to maximize engagement, productivity, and employee satisfaction. With years of experience and a team of expert facilitators, we deliver customized programs that drive real results for organizations of all sizes.
          </p>
        </div>
      </section>

      {/* Cards Section */}
      <section className="services-grid">
        {cards.map((card, index) => (
          <div key={index} className="glass-card float">
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <button className="glass-button">Learn More</button>
          </div>
        ))}
      </section>


      {/* Our Gallery Section */}
      <section className="gallery-section">
        <div className="gallery-container">
          <h2 className="gallery-title">Our Gallery</h2>
          <div className="gallery-carousel">
            {galleryImages.map((image, index) => (
              <div key={index} className="gallery-card">
                <img src={image.src} alt={image.label} className="gallery-image" />
                <div className="gallery-label">{image.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Experience Us Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Experience Us?</h2>
          <p className="cta-description">
            Don't wait any longer. Organize your next corporate event today and build a legacy of collaboration, creativity, and success.
          </p>
          <button className="cta-button" onClick={() => navigate('/book')}>BOOK NOW</button>
        </div>
      </section>
      <Chatbot />
    </div>
  );
};

export default Home;
