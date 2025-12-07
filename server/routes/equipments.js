const express = require('express');
const Equipment = require('../models/Equipment');

const router = express.Router();

// GET /api/equipments - Get all equipments
router.get('/', async (req, res) => {
  try {
    const equipments = await Equipment.find().sort({ date: -1 });
    res.json(equipments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/equipments - Add new equipment
router.post('/', async (req, res) => {
  try {
    const equipment = new Equipment(req.body);
    await equipment.save();
    res.status(201).json({ message: 'Equipment added successfully', equipment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/equipments/:id - Update equipment
router.put('/:id', async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!equipment) {
      return res.status(404).json({ error: 'Equipment not found' });
    }
    res.json(equipment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/equipments/:id - Delete equipment
router.delete('/:id', async (req, res) => {
  try {
    await Equipment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Equipment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
