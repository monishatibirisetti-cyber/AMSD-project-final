const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Template identifier
    templateId: { type: String, required: true },

    // Basic profile info
    name: { type: String, required: true },
    tagline: { type: String },
    about: { type: String },

    // Skills
    skills: [{ type: String }],

    // Projects
    projects: [
      {
        title: { type: String },
        description: { type: String },
        link: { type: String },
        technologies: [{ type: String }],
        image: { type: String } // ✅ project image file path
      }
    ],

    // Certificates & Achievements
    certificates: [
      { name: { type: String }, issuer: { type: String }, date: { type: String } }
    ],

    // Social links
    socialLinks: [
      { platform: { type: String }, url: { type: String } }
    ],

    // Resume upload
    resume: { type: String }, // ✅ resume file path

    // ✅ New field for publishing
    slug: { type: String, unique: true, sparse: true }
    // "unique" ensures no duplicates, "sparse" allows unpublished portfolios
  },
  { timestamps: true } // adds createdAt + updatedAt
);

module.exports = mongoose.model("Portfolio", PortfolioSchema);