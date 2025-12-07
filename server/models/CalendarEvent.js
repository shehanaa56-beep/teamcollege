const mongoose = require('mongoose');

const calendarEventSchema = new mongoose.Schema({
  date: { type: Date, required: true, unique: true },
  note: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CalendarEvent', calendarEventSchema);
