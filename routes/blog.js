const router = require('express').Router();
const Blog = require('../models/Blog');
const auth = require('../middleware/authMiddleware');
ы
router.get('/', async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

router.post('/', auth, async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) return res.status(400).json({ message: "Title and Body required" });
  
  const newBlog = new Blog({ title, body });
  await newBlog.save();
  res.status(201).json(newBlog);
});


router.put('/:id', auth, async (req, res) => {
  const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedBlog);
});

router.delete('/:id', auth, async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;