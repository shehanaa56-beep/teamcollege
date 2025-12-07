const express = require('express');
const CalendarEvent = require('../models/CalendarEvent');

const router = express.Router();

// GET /api/calendar-events - Get all calendar events
router.get('/', async (req, res) => {
  try {
    const events = await CalendarEvent.find().sort({ date: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/calendar-events - Add new calendar event
router.post('/', async (req, res) => {
  try {
    const event = new CalendarEvent(req.body);
    await event.save();
    res.status(201).json({ message: 'Event added successfully', event });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error
      res.status(400).json({ error: 'Date already marked' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

// DELETE /api/calendar-events/:id - Delete calendar event
router.delete('/:id', async (req, res) => {
  try {
    await CalendarEvent.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
