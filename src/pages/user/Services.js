import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Corporate Team Building',
      desc: 'Psychology-driven team-building activities designed to enhance communication, boost productivity, and reduce workplace stress.',
      features: ['Customized workshops', 'Virtual & in-person events', 'Performance tracking'],
      color: '#84fab0'
    },
    {
      title: 'Leadership Development',
      desc: 'Executive coaching and leadership programs to cultivate strong leaders who inspire and motivate their teams.',
      features: ['Executive coaching', 'Leadership workshops', '360° feedback'],
      color: '#8fd3f4'
    },
    {
      title: 'Employee Engagement',
      desc: 'Comprehensive programs to increase employee satisfaction, retention, and overall workplace morale.',
      features: ['Engagement surveys', 'Recognition programs', 'Wellness initiatives'],
      color: '#ff6b9d'
    },
    {
      title: 'Change Management',
      desc: 'Strategic support for organizational change, ensuring smooth transitions and employee buy-in.',
      features: ['Change strategy', 'Communication planning', 'Resistance management'],
      color: '#ffd93d'
    },
    {
      title: 'Diversity & Inclusion',
      desc: 'Programs to foster inclusive workplaces where all employees feel valued and can thrive.',
      features: ['D&I training', 'Inclusive culture audits', 'Bias awareness workshops'],
      color: '#a8e6cf'
    },
    {
      title: 'Work-Life Balance',
      desc: 'Initiatives to help employees achieve better work-life integration and prevent burnout.',
      features: ['Flexible work policies', 'Stress management', 'Wellness programs'],
      color: '#ffb3ba'
    },
  ];

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
      minHeight: '100vh',
      padding: '2rem 0'
    }}>
      {/* Services Header */}
      <div className="services-header" style={{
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
        <h1 className="services-title" style={{
          fontSize: '4rem',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '1rem',
          background: 'linear-gradient(45deg, #84fab0, #8fd3f4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 0 40px rgba(132, 250, 176, 0.3)',
          position: 'relative',
          zIndex: 2
        }}>Our Services</h1>
        <p className="services-description" style={{
          fontSize: '1.4rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '800px',
          margin: '0 auto',
          lineHeight: '1.6',
          position: 'relative',
          zIndex: 2
        }}>
          Comprehensive corporate team building and employee engagement solutions tailored to transform your organization
        </p>
      </div>

      {/* Services Timeline Layout */}
      <div className="services-timeline" style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2rem',
        position: 'relative'
      }}>
        {/* Timeline Line */}
        <div className="timeline-line" style={{
          position: 'absolute',
          left: '50%',
          top: '0',
          bottom: '0',
          width: '4px',
          background: 'linear-gradient(to bottom, #84fab0, #8fd3f4, #ff6b9d)',
          transform: 'translateX(-50%)',
          borderRadius: '2px',
          zIndex: 1
        }}></div>

        {services.map((service, index) => (
          <div key={index} className="service-item" style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '4rem',
            position: 'relative',
            flexDirection: index % 2 === 0 ? 'row' : 'row-reverse'
          }}>
            {/* Timeline Dot */}
            <div className="timeline-dot" style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '20px',
              height: '20px',
              background: service.color,
              borderRadius: '50%',
              border: '4px solid #1a1a2e',
              zIndex: 2,
              boxShadow: `0 0 20px ${service.color}50`
            }}></div>

            {/* Service Card */}
            <div className="service-card" style={{
              width: '45%',
              background: `linear-gradient(135deg, rgba(26, 26, 46, 0.8), rgba(22, 33, 62, 0.6))`,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '2.5rem',
              boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 50px ${service.color}20`,
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
              e.currentTarget.style.boxShadow = `0 30px 60px rgba(0, 0, 0, 0.4), 0 0 80px ${service.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.3), 0 0 50px ${service.color}20`;
            }}
            >
              {/* Background Pattern */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: `conic-gradient(from 0deg, transparent, ${service.color}10, transparent, rgba(0, 123, 255, 0.1), transparent)`,
                animation: 'rotate 20s linear infinite',
                pointerEvents: 'none',
                zIndex: -1
              }}></div>

              {/* Icon */}
              <div className="service-icon" style={{
                fontSize: '4rem',
                textAlign: 'center',
                marginBottom: '1.5rem',
                filter: `drop-shadow(0 0 20px ${service.color}50)`
              }}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="service-title" style={{
                fontSize: '1.8rem',
                fontWeight: '700',
                color: service.color,
                marginBottom: '1rem',
                textAlign: 'center'
              }}>
                {service.title}
              </h3>

              {/* Description */}
              <p className="service-desc" style={{
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                {service.desc}
              </p>

              {/* Features */}
              <ul style={{
                listStyle: 'none',
                padding: 0,
                marginBottom: '2rem'
              }}>
                {service.features.map((feature, idx) => (
                  <li key={idx} className="feature-item" style={{
                    marginBottom: '0.5rem',
                    color: 'rgba(255, 255, 255, 0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{
                      color: service.color,
                      marginRight: '0.5rem',
                      fontSize: '1.2rem'
                    }}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button className="service-button" style={{
                width: '100%',
                background: `linear-gradient(135deg, ${service.color}20, ${service.color}40)`,
                border: `2px solid ${service.color}`,
                color: service.color,
                borderRadius: '50px',
                padding: '1rem 2rem',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = `linear-gradient(135deg, ${service.color}40, ${service.color}60)`;
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = `linear-gradient(135deg, ${service.color}20, ${service.color}40)`;
                e.target.style.transform = 'scale(1)';
              }}
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>



      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .services-header {
            padding: 3rem 1rem;
          }

          .services-title {
            font-size: 2.5rem;
          }

          .services-description {
            font-size: 1.1rem;
          }

          .services-timeline {
            padding: 0 1rem;
          }

          .timeline-line {
            display: none;
          }

          .service-item {
            flex-direction: column !important;
            margin-bottom: 2rem;
          }

          .timeline-dot {
            position: static !important;
            margin-bottom: 1rem;
            transform: none !important;
          }

          .service-card {
            width: 100% !important;
            padding: 2rem;
          }

          .service-icon {
            font-size: 3rem;
          }

          .service-title {
            font-size: 1.6rem;
          }

          .service-desc {
            font-size: 1rem;
          }

          .service-button {
            padding: 1rem 2rem;
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .services-header {
            padding: 2rem 1rem;
          }

          .services-title {
            font-size: 2rem;
          }

          .services-description {
            font-size: 1rem;
          }

          .services-timeline {
            padding: 0 0.5rem;
          }

          .service-item {
            margin-bottom: 1.5rem;
          }

          .timeline-dot {
            width: 16px;
            height: 16px;
            margin-bottom: 0.75rem;
          }

          .service-card {
            padding: 1.5rem;
          }

          .service-icon {
            font-size: 2.5rem;
            margin-bottom: 1rem;
          }

          .service-title {
            font-size: 1.3rem;
          }

          .service-desc {
            font-size: 0.9rem;
          }

          .service-button {
            padding: 0.75rem 1.5rem;
            font-size: 0.9rem;
          }

          .feature-item {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Services;
