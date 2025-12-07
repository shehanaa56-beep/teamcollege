const mongoose = require('mongoose');

const companyBookingSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  industry: { type: String, required: true },
  companySize: { type: String, required: true },
  website: { type: String },
  companyAddress: { type: String, required: true },

  contactName: { type: String, required: true },
  contactTitle: { type: String, required: true },
  contactEmail: { type: String, required: true },
  contactPhone: { type: String, required: true },

  packageName: { type: String, required: true },
  participantCount: { type: Number, required: true },

  startDate: { type: Date, required: true },
  duration: { type: String },

  trainingObjectives: { type: String, required: true },
  specialRequirements: { type: String },

  budgetRange: { type: String },
  timeline: { type: String },

  additionalInfo: { type: String },

  // FIXED — Allow empty values safely
  equipmentUsed: { type: [String], default: [] },
  servicesDone: { type: [String], default: [] },
  eventsConducted: { type: [String], default: [] },
  additionalDetails: { type: String, default: "" },

  newsletter: { type: Boolean, default: false },
  followup: { type: Boolean, default: false },

  userId: { type: String },  
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CompanyBooking', companyBookingSchema);
