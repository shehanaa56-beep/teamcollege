import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleOpenReport = () => {
    navigate('/admin/reports');
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Admin Dashboard</h1>

      {/* Management Modules */}
      <section className="modules-section">
        <h2 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Management Modules</h2>
        <div className="modules-grid">
          <div className="module-card">
            <div className="module-icon">📊</div>
            <div className="module-content">
              <h3>DATA REPORT</h3>
              <p>View historical company data</p>
            </div>
            <button className="glass-button" onClick={handleOpenReport}>Open Report</button>
          </div>
          <div className="module-card">
            <div className="module-icon">🔧</div>
            <div className="module-content">
              <h3>EQUIPMENT MANAGEMENT</h3>
              <p>Manage company equipments</p>
            </div>
            <button className="glass-button" onClick={() => navigate('/equipment-details')}>View Equipments</button>
          </div>
          <div className="module-card">
            <div className="module-icon">📅</div>
            <div className="module-content">
              <h3>SCHEDULING CALENDAR</h3>
              <p>Event scheduling calendar</p>
            </div>
            <button
  onClick={() => navigate("/admin/calendar")}
  style={{
    background: 'rgba(0,0,0,0.4)',
    color: '#fff',
    padding: '0.8rem 1.5rem',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer'
  }}
>
  Open Calendar
</button>

          </div>
          <div className="module-card">
            <div className="module-icon">📄</div>
            <div className="module-content">
              <h3>JOB APPLICATION</h3>
              <p>View resumes and accept/decline applicants</p>
            </div>
            <button className="glass-button" onClick={() => navigate('/admin/manage-careers')}>Manage Applications</button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;
