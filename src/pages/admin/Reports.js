import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Reports.css';

const Reports = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    details: '',
    activities: '',
    equipmentUsed: '',
    hoursSpend: '',
    notes: ''
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [allReports, setAllReports] = useState([]);

  useEffect(() => {
    fetchAllReports();
  }, []);

  const fetchAllReports = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/company-bookings/reports');
      setAllReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Submitting report data:', formData);
      const response = await axios.post('http://localhost:5000/api/company-bookings/reports', formData);
      console.log('Report submission response:', response.data);
      setSubmittedData(formData);
      fetchAllReports(); // Refresh the reports list
      alert('Report submitted successfully!');
    } catch (error) {
      console.error('Error submitting report:', error);
      alert(`Error submitting report: ${error.response?.data?.error || error.message}`);
    }
  };

  const handleDownloadPDF = async (reportData = null) => {
    const dataToDownload = reportData || submittedData;
    if (!dataToDownload) return;
    try {
      const response = await axios.post('http://localhost:5000/api/report-download/download/pdf', dataToDownload, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `company-report-${dataToDownload.companyName || 'report'}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading PDF:', error);
    }
  };

  const handleDownloadExcel = async (reportData = null) => {
    const dataToDownload = reportData || submittedData;
    if (!dataToDownload) return;
    try {
      const response = await axios.post('http://localhost:5000/api/report-download/download/excel', dataToDownload, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `company-report-${dataToDownload.companyName || 'report'}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading Excel:', error);
    }
  };

  return (
    <div className="reports-page">
      <div className="reports-card">
        <h1>Generate Company Report</h1>
        <form onSubmit={handleSubmit}>
          {/* Company Name */}
          <label className="report-label">Company Name</label>
          <input
            type="text"
            name="companyName"
            className="report-input"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
            required
          />

          {/* Details */}
          <label className="report-label">Details</label>
          <textarea
            name="details"
            className="report-textarea"
            value={formData.details}
            onChange={handleChange}
            placeholder="Enter details"
            rows="3"
            required
          />

          {/* Activities */}
          <label className="report-label">Activities</label>
          <textarea
            name="activities"
            className="report-textarea"
            value={formData.activities}
            onChange={handleChange}
            placeholder="Enter activities"
            rows="3"
            required
          />

          {/* Equipment Used */}
          <label className="report-label">Equipment Used</label>
          <input
            type="text"
            name="equipmentUsed"
            className="report-input"
            value={formData.equipmentUsed}
            onChange={handleChange}
            placeholder="Enter equipment used"
            required
          />

          {/* Hours Spend */}
          <label className="report-label">Hours Spend</label>
          <input
            type="number"
            name="hoursSpend"
            className="report-input"
            value={formData.hoursSpend}
            onChange={handleChange}
            placeholder="Enter hours spent"
            required
          />

          {/* Notes */}
          <label className="report-label">Notes</label>
          <textarea
            name="notes"
            className="report-textarea"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Enter notes"
            rows="3"
            required
          />

          {/* Submit Button */}
          <button type="submit" className="report-btn submit">
            Submit Report
          </button>
        </form>

        {/* Display submitted data in a card */}
        {submittedData && (
          <div className="submitted-card">
            <h2>Submitted Report Data</h2>
            <p><strong>Company Name:</strong> {submittedData.companyName}</p>
            <p><strong>Details:</strong> {submittedData.details}</p>
            <p><strong>Activities:</strong> {submittedData.activities}</p>
            <p><strong>Equipment Used:</strong> {submittedData.equipmentUsed}</p>
            <p><strong>Hours Spent:</strong> {submittedData.hoursSpend}</p>
            <p><strong>Notes:</strong> {submittedData.notes}</p>

          </div>
        )}

        {/* Display all stored reports */}
        {allReports.length > 0 && (
          <div className="all-reports-section" style={{ marginTop: '30px' }}>
            <h2>All Stored Reports</h2>
            {allReports.map((report, index) => (
              <div key={report._id} className="submitted-card" style={{ marginBottom: '20px' }}>
                <h3>Report #{index + 1} - {report.companyName}</h3>
                <p><strong>Date:</strong> {new Date(report.date).toLocaleDateString()}</p>
                <p><strong>Company Name:</strong> {report.companyName}</p>
                <p><strong>Details:</strong> {report.details}</p>
                <p><strong>Activities:</strong> {report.activities}</p>
                <p><strong>Equipment Used:</strong> {report.equipmentUsed}</p>
                <p><strong>Hours Spent:</strong> {report.hoursSpend}</p>
                <p><strong>Notes:</strong> {report.notes}</p>

                {/* Download Buttons for each report */}
                <div className="report-buttons" style={{ marginTop: '15px' }}>
                  <button
                    type="button"
                    onClick={() => handleDownloadPDF(report)}
                    className="report-btn pdf"
                  >
                    Download PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadExcel(report)}
                    className="report-btn excel"
                  >
                    Download Excel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
