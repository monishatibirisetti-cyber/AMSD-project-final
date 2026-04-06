const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

// Routes
const authRoutes = require('./routes/auth');
const portfolioRoutes = require('./routes/portfolio');
const templateRoutes = require('./routes/templates');
const adminRoutes = require('./routes/admin');   // ✅ new admin route

// Middleware
const authMiddleware = require('./middleware/auth');
const roleMiddleware = require('./middleware/role');

dotenv.config();
const app = express();

// ✅ Enable CORS for frontend (React runs on localhost:3000)
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ✅ Parse JSON bodies
app.use(express.json());

// ✅ Serve uploaded files (resume, project images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Auth routes
app.use('/auth', authRoutes);

// ✅ Portfolio routes (user-specific)
app.use('/api/portfolio', portfolioRoutes);

// ✅ Template routes (admin-managed)
app.use('/api/templates', templateRoutes);

// ✅ Admin routes (protected)
app.use('/api/admin', adminRoutes);

// ✅ Protected route for all logged-in users
app.get('/dashboard', authMiddleware, (req, res) => {
  res.json({
    message: `Welcome ${req.user.name}`,
    email: req.user.email,
    role: req.user.role
  });
});

// ✅ Admin-only test route
app.get('/admin', authMiddleware, roleMiddleware('admin'), (req, res) => {
  res.json({ message: "Welcome Admin! You have special privileges." });
});

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));