import React from 'react';
import './packages.css';

const Packages = () => {

  const packages = [
    {
      title: 'Skill-Building Package',
      description: 'Enhance employee skills with structured training sessions and workshops.',
      features: [
        'Admin schedules sessions',
        'Certificates for completion',
        'Customizable based on skill level'
      ],
      color: '#84fab0',
    },
    {
      title: 'Corporate Events Package',
      description: 'Engaging team-building events to strengthen workplace collaboration.',
      features: [
        'List of available events',
        'Custom corporate games',
        'Tailored for company culture'
      ],
      color: '#8fd3f4',
    },
    {
      title: 'Creative Challenges Package',
      description: 'Boost creativity and problem-solving with interactive challenges.',
      features: [
        'Innovative and fun exercises',
        'Designed for team engagement',
        'Improves productivity'
      ],
      color: '#ff6b9d',
    },
    {
      title: 'Problem-Solving Activities Package',
      description: 'Improve analytical and problem-solving skills through real-life exercises.',
      features: [
        'Administrator designs exercises',
        'Teams take part in challenges',
        'Enhances critical thinking'
      ],
      color: '#ffd93d',
    }
  ];



  return (
    <div className="packages-page">
      {/* Unique Hero Section */}
      <section className="packages-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Premium Packages</h1>
            <p className="hero-description">
              Transform your team's potential with our cutting-edge corporate solutions
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Companies Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
        <div className="floating-elements">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
          <div className="floating-circle circle-4"></div>
        </div>
      </section>

      {/* Unique Packages Showcase */}
      <div className="packages-showcase">
        <div className="showcase-header">
          <h2>Choose Your Perfect Solution</h2>
          <p>Each package is meticulously designed to deliver exceptional results</p>
        </div>

        <div className="packages-mosaic">
          {packages.map((pkg, index) => (
            <div key={index} className={`mosaic-card card-${index + 1}`}>
              <div className="card-header">
                <div className="card-icon" style={{ color: pkg.color }}>
                  {pkg.icon}
                </div>
                <div className="card-badge" style={{ background: pkg.color }}>
                  Popular
                </div>
              </div>

              <div className="card-content">
                <h3 style={{ color: pkg.color }}>{pkg.title}</h3>
                <p>{pkg.description}</p>

                <div className="features-list">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <span className="feature-check" style={{ color: pkg.color }}>✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>


            </div>
          ))}
        </div>
      </div>


    </div>
  );
};

export default Packages;
