// File: server/middleware/adminMiddleware.js

const User = require('../models/User');

const adminMiddleware = async (req, res, next) => {
  try {
    // req.user.id should be attached by the preceding authMiddleware
    if (!req.user || !req.user.id) {
        return res.status(401).json({ msg: 'Authentication error, user not found.' });
    }
    
    const user = await User.findById(req.user.id);

    if (user && user.role === 'admin') {
      next(); // User is an admin, proceed
    } else {
      res.status(403).json({ msg: 'Forbidden: Admin access required.' });
    }
  } catch (err) {
    console.error('Error in admin middleware:', err.message);
    res.status(500).send('Server Error');
  }
};

module.exports = adminMiddleware;