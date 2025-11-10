const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  accessLevel: {
    type: String,
    enum: ['free', 'basic', 'premium'],
    required: true,
  },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('content', ContentSchema);