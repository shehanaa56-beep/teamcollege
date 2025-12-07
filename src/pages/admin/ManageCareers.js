import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassButton from '../../components/GlassButton';

const ManageCareers = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/job-applications');
      setSubmissions(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch applications');
      setLoading(false);
    }
  };

  const handleViewResume = async (application) => {
    if (application.resume) {
      // Extract filename from resume path (handles both Windows and Unix paths)
      const pathParts = application.resume.split(/[/\\]/);
      const filename = pathParts[pathParts.length - 1];
      const resumeUrl = `uploads/${filename}`;

      // Open resume in new tab
      window.open(`http://localhost:5000/${resumeUrl}`, '_blank');

      // Update status to "Viewed" if not already viewed
      if (application.status !== 'Viewed') {
        try {
          await axios.put(`http://localhost:5000/api/job-applications/${application._id}`, { status: 'Viewed' });
          setSubmissions(submissions.map(s => s._id === application._id ? { ...s, status: 'Viewed' } : s));
        } catch (err) {
          console.error('Failed to update status:', err);
        }
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/job-applications/${id}`, { status: newStatus });
      setSubmissions(submissions.map(s => s._id === id ? { ...s, status: newStatus } : s));
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/job-applications/${id}`);
      setSubmissions(submissions.filter(s => s._id !== id));
    } catch (err) {
      console.error('Failed to delete application:', err);
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#fff' }}>Manage Job Applications</h1>
      
      <div className="table-container">
        <table className="glass-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((submission) => (
              <tr key={submission._id}>
                <td>{submission._id}</td>
                <td>{submission.name}</td>
                <td>{submission.email}</td>
                <td>{submission.position}</td>
                <td>
                  <select
  className="status-select"
  value={submission.status}
  onChange={(e) => handleStatusChange(submission._id, e.target.value)}
>

                    <option value="Pending">Pending</option>
                    <option value="Viewed">Viewed</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td>{new Date(submission.date).toLocaleDateString()}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <GlassButton variant="secondary" onClick={() => handleViewResume(submission)}>View</GlassButton>
                    <GlassButton variant="secondary" onClick={() => handleDelete(submission._id)}>Delete</GlassButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCareers;
