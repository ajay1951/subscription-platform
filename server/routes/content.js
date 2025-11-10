const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Content = require('../models/Content');
const User = require('../models/User');

// @route   GET api/content
// @desc    Get content based on user's subscription
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const userLevel = user.subscription.status;

    let accessLevels = [];
    if (userLevel === 'premium') {
      accessLevels = ['free', 'basic', 'premium'];
    } else if (userLevel === 'basic') {
      accessLevels = ['free', 'basic'];
    } else {
      accessLevels = ['free'];
    }

    const content = await Content.find({ accessLevel: { $in: accessLevels } });
    res.json(content);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;