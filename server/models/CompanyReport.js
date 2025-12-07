const mongoose = require('mongoose');

const companyReportSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  details: { type: String, required: true },
  activities: { type: String, required: true },
  equipmentUsed: { type: String, required: true },
  hoursSpend: { type: Number, required: true },
  notes: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CompanyReport', companyReportSchema);
