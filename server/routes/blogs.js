const express = require('express');
const multer = require('multer');
const path = require('path');
const Blog = require('../models/Blog');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'server/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// GET /api/blogs - Get all published blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find({ published: true }).sort({ date: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/blogs/admin - Get all blogs (for admin)
router.get('/admin', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/blogs - Create new blog
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, content, excerpt, author, image: imageUrl } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : (imageUrl || null);

    const blog = new Blog({
      title,
      content,
      excerpt,
      author: author || 'Admin',
      image
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /api/blogs/:id - Update blog
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, content, excerpt, author, published, image: imageUrl } = req.body;
    const updateData = { title, content, excerpt, author, published };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    } else if (imageUrl !== undefined) {
      updateData.image = imageUrl;
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    res.json(blog);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/blogs/:id - Delete blog
router.delete('/:id', async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
