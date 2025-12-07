const express = require('express');
const multer = require('multer');
const path = require('path');
const JobApplication = require('../models/JobApplication');
const { auth } = require('./auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'server/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// POST /api/job-applications - Submit job application (requires login)
router.post('/', auth, upload.single('resume'), async (req, res) => {
  try {
    const { name, email, position, message } = req.body;
    const resume = req.file ? req.file.path : null;

    const application = new JobApplication({
      name,
      email,
      position,
      resume,
      message,
      userId: req.user.userId
    });

    await application.save();
    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/job-applications - Get all job applications (for admin)
router.get('/', async (req, res) => {
  try {
    const applications = await JobApplication.find().sort({ date: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/job-applications/:id - Update application status
router.put('/:id', async (req, res) => {
  try {
    const application = await JobApplication.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/job-applications/:id - Delete application
router.delete('/:id', async (req, res) => {
  try {
    await JobApplication.findByIdAndDelete(req.params.id);
    res.json({ message: 'Application deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
