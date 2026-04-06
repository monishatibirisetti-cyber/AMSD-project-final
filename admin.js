const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Template = require("../models/Template");
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");

// ===== USER ROUTES =====

// Get all users
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    const users = await User.find();
    res.json(users);
  }
);

// Add new user
router.post(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({ name, email, password: hashedPassword, role });
      await user.save();
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// Delete user
router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  }
);

// ===== TEMPLATE ROUTES =====

// Get all templates
router.get(
  "/templates",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    const templates = await Template.find();
    res.json(templates);
  }
);

// Add new template
router.post(
  "/templates",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const { name, description } = req.body;
      const template = new Template({ name, description });
      await template.save();
      res.status(201).json(template);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// Delete template
router.delete(
  "/templates/:id",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    await Template.findByIdAndDelete(req.params.id);
    res.json({ message: "Template deleted" });
  }
);

module.exports = router;