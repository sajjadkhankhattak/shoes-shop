const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const store = require('../data/store');

const isDbConnected = () => mongoose.connection.readyState === 1;

// Protect routes — verify JWT and attach user to req
const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check for Bearer token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized — no token provided');
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'solemate_secret');

    if (isDbConnected()) {
      req.user = await User.findById(decoded.id).select('-password');
    } else {
      const u = store.findUserById(decoded.id);
      if (u) {
        const { password, ...userWithoutPass } = u;
        req.user = userWithoutPass;
      }
    }

    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized — user not found');
    }

    next();
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized — token invalid or expired');
  }
});

// Admin-only middleware — must be used AFTER protect
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    throw new Error('Access denied — admin only');
  }
};

module.exports = { protect, adminOnly };
