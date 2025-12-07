const express = require('express');
const CompanyReport = require('../models/CompanyReport');

const router = express.Router();

// POST /api/company-bookings/reports - Save a report
router.post('/reports', async (req, res) => {
  try {
    console.log('Received report data:', req.body);
    const reportData = {
      ...req.body,
      hoursSpend: parseInt(req.body.hoursSpend, 10) // Ensure hoursSpend is a number
    };
    const report = new CompanyReport(reportData);
    const savedReport = await report.save();
    console.log('Report saved successfully:', savedReport._id);
    res.status(201).json({ message: 'Report submitted successfully', report: savedReport });
  } catch (error) {
    console.error('Error saving report:', error);
    res.status(400).json({ error: error.message });
  }
});

// GET /api/company-bookings/reports - Fetch all reports
router.get('/reports', async (req, res) => {
  try {
    const reports = await CompanyReport.find().sort({ date: -1 });
    console.log(`Fetched ${reports.length} reports from database`);
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
