import React, { useState } from 'react';
import axios from 'axios';
import './Book.css';

const Book = () => {
  const [showForm, setShowForm] = useState(false);

  const handleFormSubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem('token');
  if (!token) {
    alert('Please login to submit a company booking.');
    return;
  }

  const formData = new FormData(e.target);

  const bookingData = {
    companyName: formData.get('companyName'),
    industry: formData.get('industry'),
    companySize: formData.get('companySize'),
    website: formData.get('website'),
    companyAddress: formData.get('companyAddress'),

    contactName: formData.get('contactName'),
    contactTitle: formData.get('contactTitle'),
    contactEmail: formData.get('contactEmail'),
    contactPhone: formData.get('contactPhone'),

    packageName: formData.get('programType'),
    participantCount: Number(formData.get('participantCount')),

    startDate: formData.get('startDate'), // FIXED — do NOT use new Date()
    duration: formData.get('duration'),

    trainingObjectives: formData.get('trainingObjectives'),
    specialRequirements: formData.get('specialRequirements'),

    budgetRange: formData.get('budgetRange'),
    timeline: formData.get('timeline'),
    additionalInfo: formData.get('additionalInfo'),

    newsletter: formData.get('newsletter') === 'on',
    followup: formData.get('followup') === 'on',
  };

  try {
    await axios.post('http://localhost:5000/api/company-bookings', bookingData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    alert('Company booking submitted successfully!');
    setShowForm(false);

  } catch (error) {
    console.error('Error submitting booking:', error);

    if (error.response?.status === 401) {
      alert('Please login to submit a company booking.');
    } else {
      alert('Error submitting booking. Please try again.');
    }
  }
};

  return (
    <div className="book-container">
      {/* Hero Section */}
      <section className="book-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Company Booking</h1>
            <p className="hero-description">
              Schedule comprehensive corporate training programs and team development sessions for your organization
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
        </div>
      </section>

      {/* Services Showcase */}
      <div className="services-showcase">
        <div className="showcase-header">
          <h2>Comprehensive Company Booking</h2>
          <p>Get detailed information and book our complete corporate training solutions</p>
        </div>

        <div className="services-grid">

          {/* CARD 1 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Profile</span>
            </div>
            <div className="card-content">
              <h3>Company Profile</h3>
              <p>Detailed company information, industry focus, and organizational structure assessment</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Industry type and sector</div>
                <div className="detail-item"><span className="detail-icon">•</span>Company size and structure</div>
                <div className="detail-item"><span className="detail-icon">•</span>Current training needs</div>
                <div className="detail-item"><span className="detail-icon">•</span>Organizational goals</div>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Assessment</span>
            </div>
            <div className="card-content">
              <h3>Team Assessment</h3>
              <p>Comprehensive evaluation of team dynamics, skills, and development requirements</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Team size and composition</div>
                <div className="detail-item"><span className="detail-icon">•</span>Skill gap analysis</div>
                <div className="detail-item"><span className="detail-icon">•</span>Performance metrics</div>
                <div className="detail-item"><span className="detail-icon">•</span>Development priorities</div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Planning</span>
            </div>
            <div className="card-content">
              <h3>Program Planning</h3>
              <p>Customized training program design with detailed scheduling and milestones</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Program duration and phases</div>
                <div className="detail-item"><span className="detail-icon">•</span>Session scheduling</div>
                <div className="detail-item"><span className="detail-icon">•</span>Milestone tracking</div>
                <div className="detail-item"><span className="detail-icon">•</span>Progress monitoring</div>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Custom</span>
            </div>
            <div className="card-content">
              <h3>Service Customization</h3>
              <p>Tailored solutions designed specifically for your company's unique requirements</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Custom training modules</div>
                <div className="detail-item"><span className="detail-icon">•</span>Industry-specific content</div>
                <div className="detail-item"><span className="detail-icon">•</span>Company culture integration</div>
                <div className="detail-item"><span className="detail-icon">•</span>Flexible delivery options</div>
              </div>
            </div>
          </div>

          {/* CARD 5 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Analytics</span>
            </div>
            <div className="card-content">
              <h3>Progress Tracking</h3>
              <p>Detailed reporting and analytics to measure training effectiveness and ROI</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Real-time progress updates</div>
                <div className="detail-item"><span className="detail-icon">•</span>Performance analytics</div>
                <div className="detail-item"><span className="detail-icon">•</span>ROI measurement</div>
                <div className="detail-item"><span className="detail-icon">•</span>Success metrics</div>
              </div>
            </div>
          </div>

          {/* CARD 6 */}
          <div className="service-card">
            <div className="card-header">
              <div className="card-icon"></div>
              <span className="card-badge">Support</span>
            </div>
            <div className="card-content">
              <h3>Ongoing Support</h3>
              <p>Continuous support and follow-up to ensure long-term success and implementation</p>
              <div className="service-details">
                <div className="detail-item"><span className="detail-icon">•</span>Dedicated account manager</div>
                <div className="detail-item"><span className="detail-icon">•</span>Post-training support</div>
                <div className="detail-item"><span className="detail-icon">•</span>Regular check-ins</div>
                <div className="detail-item"><span className="detail-icon">•</span>Additional resources</div>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-cta">
          <h3>Ready to Book Your Company Program?</h3>
          <p>Fill out our detailed booking form to get started with a comprehensive corporate training solution</p>
          <button className="book-now-btn" onClick={() => setShowForm(true)}>
            Book Company Program
          </button>
        </div>
      </div>

      {/* FULL PAGE FORM (not popup) */}
      {showForm && (
        <div className="form-fullpage">
          <div className="form-container-full">
            <div className="form-header">
              <h3>Company Booking Details</h3>
              <button className="close-button" onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleFormSubmit} className="booking-form">

              {/* ⭐ ALL YOUR FORM CONTENT BELOW IS EXACTLY THE SAME ⭐ */}

              {/* Company Information */}
              <div className="form-section">
                <h4>🏢 Company Information</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="companyName">Company Name *</label>
                    <input type="text" id="companyName" name="companyName" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="industry">Industry/Sector *</label>
                    <select id="industry" name="industry" required>
                      <option value="">Select Industry</option>
                      <option value="technology">Technology</option>
                      <option value="finance">Finance & Banking</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="education">Education</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="retail">Retail & E-commerce</option>
                      <option value="consulting">Consulting</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="companySize">Company Size *</label>
                    <select id="companySize" name="companySize" required>
                      <option value="">Select Size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="501-1000">501-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="website">Company Website</label>
                    <input type="url" id="website" name="website" placeholder="https://www.company.com" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="companyAddress">Company Address *</label>
                  <textarea id="companyAddress" name="companyAddress" rows="3" placeholder="Full company address including city, state, and zip code" required></textarea>
                </div>
              </div>

              {/* Contact Information */}
              <div className="form-section">
                <h4>👤 Primary Contact</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactName">Full Name *</label>
                    <input type="text" id="contactName" name="contactName" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactTitle">Job Title *</label>
                    <input type="text" id="contactTitle" name="contactTitle" placeholder="e.g., HR Manager, CEO" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactEmail">Email Address *</label>
                    <input type="email" id="contactEmail" name="contactEmail" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactPhone">Phone Number *</label>
                    <input type="tel" id="contactPhone" name="contactPhone" required />
                  </div>
                </div>
              </div>

              {/* Program Details */}
              <div className="form-section">
                <h4>🎯 Program Details</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="programType">Package Name *</label>
                    <select id="programType" name="programType" required>
                      <option value="">Select Package</option>
                      <option value="skill-building">Skill-Building Package</option>
                      <option value="corporate-events">Corporate Events Package</option>
                      <option value="creative-challenges">Creative Challenges Package</option>
                      <option value="problem-solving">Problem-Solving Activities Package</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="participantCount">Number of Participants *</label>
                    <input type="number" id="participantCount" name="participantCount" min="5" max="500" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="startDate">Preferred Start Date *</label>
                    <input type="date" id="startDate" name="startDate" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="duration">Program Duration</label>
                    <select id="duration" name="duration">
                      <option value="">Select Duration</option>
                      <option value="half-day">Half Day (4 hours)</option>
                      <option value="full-day">Full Day (8 hours)</option>
                      <option value="multi-day">Multi-Day Program</option>
                      <option value="ongoing">Ongoing Program</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="trainingObjectives">Training Objectives *</label>
                  <textarea id="trainingObjectives" name="trainingObjectives" rows="4" placeholder="Describe your training goals, specific skills to develop, and expected outcomes..." required></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="specialRequirements">Special Requirements</label>
                  <textarea id="specialRequirements" name="specialRequirements" rows="3" placeholder="Any special accommodations, equipment needs, or specific preferences..."></textarea>
                </div>
              </div>

              {/* Budget & Timeline */}
              <div className="form-section">
                <h4>💰 Budget & Timeline</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="budgetRange">Budget Range</label>
                    <select id="budgetRange" name="budgetRange">
                      <option value="">Select Budget Range</option>
                      <option value="under-5k">Under $5,000</option>
                      <option value="5k-15k">$5,000 - $15,000</option>
                      <option value="15k-30k">$15,000 - $30,000</option>
                      <option value="30k-50k">$30,000 - $50,000</option>
                      <option value="over-50k">Over $50,000</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="timeline">Timeline Urgency</label>
                    <select id="timeline" name="timeline">
                      <option value="">Select Urgency</option>
                      <option value="immediate">Immediate (within 2 weeks)</option>
                      <option value="soon">Soon (within 1 month)</option>
                      <option value="flexible">Flexible (1-3 months)</option>
                      <option value="planning">Planning (3+ months)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="form-section">
                <h4>📝 Additional Information</h4>
                <div className="form-group">
                  <label htmlFor="additionalInfo">Any Additional Information</label>
                  <textarea id="additionalInfo" name="additionalInfo" rows="4" placeholder="Share any other relevant information about your company or training needs..."></textarea>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" id="newsletter" name="newsletter" />
                    <span className="checkmark"></span>
                    Subscribe to our newsletter for training tips and updates
                  </label>
                </div>

                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input type="checkbox" id="followup" name="followup" />
                    <span className="checkmark"></span>
                    I agree to follow-up communications regarding this booking
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  Submit Company Booking
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Book;
