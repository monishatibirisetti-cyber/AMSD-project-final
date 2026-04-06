const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const roleMiddleware = require("../middleware/role");

// ✅ Accessible to any logged-in user
router.get("/", authMiddleware, (req, res) => {
  res.json({
    name: req.user.name,
    email: req.user.email,
    role: req.user.role
  });
});

// ✅ Example: Admin-only route
router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
  res.json({ message: "Welcome Admin! You have special privileges." });
});

module.exports = router;