const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  subscription: {
    status: {
      type: String,
      enum: ['free', 'basic', 'premium'],
      default: 'free',
    },
    stripeCustomerId: { type: String },
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
      default: 'user',
  },
  register_date: { type: Date, default: Date.now },
});

// Middleware to hash password before saving
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model('user', UserSchema);