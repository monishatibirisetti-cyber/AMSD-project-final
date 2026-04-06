const express = require('express');
const Template = require('../models/Template');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');

const router = express.Router();

// Admin: Add template
router.post('/add', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    const { name, description, theme, layout } = req.body;
    const template = new Template({ name, description, theme, layout });
    await template.save();
    res.json({ message: "Template added", template });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete template
router.delete('/:id', authMiddleware, roleMiddleware('admin'), async (req, res) => {
  try {
    await Template.findByIdAndDelete(req.params.id);
    res.json({ message: "Template deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public: Get all templates
router.get('/', async (req, res) => {
  try {
    const templates = await Template.find();
    res.json({ templates });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public: Get template by ID
router.get('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    res.json(template || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;