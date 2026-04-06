const mongoose = require('mongoose');

const TemplateSchema = new mongoose.Schema({
  name: { type: String, required: true },        // e.g. "CreativeBlue"
  description: { type: String },                 // short summary
  theme: { type: String },                       // e.g. "blue", "teal", "white"
  layout: { type: String },                      // optional layout config or JSON
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Template', TemplateSchema);