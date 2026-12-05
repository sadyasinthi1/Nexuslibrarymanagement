const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  author: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, default: 'General', trim: true, maxlength: 60 },
  status: { type: String, enum: ['Available', 'Borrowed'], default: 'Available' },
  isPublic: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
bookSchema.index({ createdBy: 1, createdAt: -1 });
bookSchema.index({ isPublic: 1, createdAt: -1 });
module.exports = mongoose.model('Book', bookSchema);
