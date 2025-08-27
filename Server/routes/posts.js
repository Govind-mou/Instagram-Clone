const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const User = require('../models/User');

// multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// POST /api/posts - create with image
router.post('/', [auth, upload.single('image')], async (req, res) => {
  try {
    const caption = req.body.caption || '';
    if (!req.file) return res.status(400).json({ message: 'Image required' });

    const imageUrl = `/uploads/${req.file.filename}`;
    const post = new Post({ caption, imageUrl, author: req.user.id });
    await post.save();
    await post.populate('author', 'username name avatarUrl');

    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/posts - get feed (latest first)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'username name avatarUrl').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username name avatarUrl');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
