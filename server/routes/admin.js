// File: server/routes/admin.js

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
const User = require('../models/User');

// Route for getting all users
router.get('/users', auth, admin, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Route for getting dashboard stats
router.get('/stats', auth, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const freeUsers = await User.countDocuments({ 'subscription.status': 'free' });
    const basicUsers = await User.countDocuments({ 'subscription.status': 'basic' });
    const premiumUsers = await User.countDocuments({ 'subscription.status': 'premium' });

    res.json({
      totalUsers,
      subscriptionCounts: {
        free: freeUsers,
        basic: basicUsers,
        premium: premiumUsers,
      },
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;