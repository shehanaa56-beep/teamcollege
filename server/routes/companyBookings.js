const express = require('express');
const CompanyBooking = require('../models/CompanyBooking');
const CompanyReport = require('../models/CompanyReport');
const { auth } = require('./auth');

const router = express.Router();

// POST /api/company-bookings - Submit company booking
router.post('/', auth, async (req, res) => {
  try {
    console.log("📥 Received booking data:", req.body);   // Debug log

    const bookingData = { ...req.body, userId: req.user.userId };
    const booking = new CompanyBooking(bookingData);

    await booking.save();
    res.status(201).json({ message: 'Company booking submitted successfully' });

  } catch (error) {
    console.error("❌ Booking Error:", error);
    res.status(400).json({ error: error.message });
  }
});

// GET all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await CompanyBooking.find().sort({ date: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE booking
router.put('/:id', async (req, res) => {
  try {
    const booking = await CompanyBooking.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    res.json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE booking
router.delete('/:id', async (req, res) => {
  try {
    await CompanyBooking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reports
router.post('/reports', async (req, res) => {
  try {
    const report = new CompanyReport(req.body);
    await report.save();
    res.status(201).json({ message: 'Report submitted successfully', report });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/reports', async (req, res) => {
  try {
    const reports = await CompanyReport.find().sort({ date: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
