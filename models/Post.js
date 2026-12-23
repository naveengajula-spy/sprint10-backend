const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    // author is optional because the React form has no login yet
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    // only the Cloudinary link is saved here, not the image itself
    thumbnailUrl: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);
