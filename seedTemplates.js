// seedTemplates.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Template = require("./models/Template");

dotenv.config();

const templates = [
  {
    name: "Modern Brown",
    description: "A warm, professional brown theme",
    theme: "brown",
    layout: "modern",
    thumbnail: "/images/templates/modern-brown.png"
  },
  {
    name: "Creative Blue",
    description: "A vibrant creative blue theme",
    theme: "blue",
    layout: "creative",
    thumbnail: "/images/templates/creative-blue.png"
  },
  {
    name: "Minimal White",
    description: "A clean, minimal white theme",
    theme: "white",
    layout: "minimal",
    thumbnail: "/images/templates/minimal-white.png"
  }
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    // Clear existing templates (optional)
    await Template.deleteMany({});
    console.log("🗑️ Existing templates cleared");

    // Insert new templates
    await Template.insertMany(templates);
    console.log("🎉 Templates seeded successfully");

    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });