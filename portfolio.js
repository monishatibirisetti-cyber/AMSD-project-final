const express = require("express");
const path = require("path");
const multer = require("multer");
const Portfolio = require("../models/Portfolio");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// ---------------- Multer Storage ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // store files in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ---------------- Portfolio Routes ----------------

// Save or update full portfolio for a user + template
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      templateId,
      name,
      tagline,
      about,
      skills,
      projects,
      certificates,
      socialLinks,
      resume
    } = req.body;

    if (!templateId || !name) {
      return res.status(400).json({ error: "Template ID and name are required" });
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user.id, templateId },
      {
        userId: req.user.id,
        templateId,
        name,
        tagline,
        about,
        skills,
        projects,
        certificates,
        socialLinks,
        resume
      },
      { new: true, upsert: true }
    );

    res.json({ message: "Portfolio saved/updated", portfolio });
  } catch (err) {
    console.error("Error saving portfolio:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get portfolio for a specific user + template
router.get("/:templateId", authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      userId: req.user.id,
      templateId: req.params.templateId
    }).sort({ updatedAt: -1 });

    res.json(portfolio || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all portfolios for a user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json({ portfolios });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Upload Routes ----------------

// Upload resume
router.post("/upload/resume", authMiddleware, upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No resume file uploaded" });
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.user.id },
      { resume: req.file.filename },
      { new: true }
    );

    res.json({ message: "Resume uploaded", portfolio });
  } catch (err) {
    console.error("Resume upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Upload project image
router.post("/upload/project-image", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file uploaded" });
    }

    const { projectId } = req.body;
    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) return res.status(404).json({ error: "Portfolio not found" });

    // Try MongoDB _id first, fallback to array index
    let project = portfolio.projects.id(projectId);
    if (!project && !isNaN(projectId)) {
      project = portfolio.projects[parseInt(projectId)];
    }

    if (!project) return res.status(404).json({ error: "Project not found" });

    project.image = req.file.filename;
    await portfolio.save();

    res.json({ message: "Project image uploaded", portfolio });
  } catch (err) {
    console.error("Project image upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Publishing Routes ----------------

// Publish portfolio (generate public slug)
router.post("/publish/:templateId", authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      userId: req.user.id,
      templateId: req.params.templateId
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    // Generate slug: name + template
    const baseSlug = `${portfolio.name.toLowerCase().replace(/\s+/g, "-")}-${portfolio.templateId.toLowerCase()}`;
    let slug = baseSlug;

    // Ensure uniqueness
    let counter = 1;
    while (await Portfolio.findOne({ slug })) {
      slug = `${baseSlug}-${counter++}`;
    }

    portfolio.slug = slug;
    await portfolio.save();

    /*res.json({
      message: "Portfolio published successfully",
      publicUrl: `http://localhost:5000/portfolio/${slug}`, // ✅ matches new route
      portfolio
    });*/
    res.json({
 /* message: "Portfolio published successfully",
  publicUrl: `http://localhost:5000/api/portfolio/portfolio/${slug}`, // ✅ corrected
  portfolio
});*/
message: "Portfolio published successfully",
  publicUrl: `http://localhost:3000/portfolio/${slug}`, // ✅ corrected
  portfolio
});
  } catch (err) {
    console.error("Error publishing portfolio:", err);
    res.status(500).json({ error: err.message });
  }
});

// Public portfolio view (no auth required) under /portfolio/:slug
router.get("/portfolio/:slug", async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ slug: req.params.slug });
    if (!portfolio) return res.status(404).send("Portfolio not found");

    // For now, return JSON — later you can render a React page
    res.json(portfolio);
  } catch (err) {
    console.error("Error fetching public portfolio:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;