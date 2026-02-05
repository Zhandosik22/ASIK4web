const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: String, default: "Anonymous" },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Связь с пользователем
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);