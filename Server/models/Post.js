const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  caption: { type: String, default: '' },
  imageUrl: { type: String, required: true }, // /uploads/...
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);
