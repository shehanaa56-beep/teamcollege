const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String }, // File path for blog image
  excerpt: { type: String }, // Short description for preview
  author: { type: String, default: 'Admin' },
  date: { type: Date, default: Date.now },
  published: { type: Boolean, default: true }
});

module.exports = mongoose.model('Blog', blogSchema);
