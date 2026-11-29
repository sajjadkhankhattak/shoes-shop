const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const store = require('../data/store');
const asyncHandler = require('express-async-handler');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const isDbConnected = () => mongoose.connection.readyState === 1;

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// @desc    Get all products (admin view — includes stock)
// @route   GET /api/admin/products
router.get(
  '/products',
  asyncHandler(async (req, res) => {
    if (!isDbConnected()) {
      return res.json({ success: true, products: store.getProducts() });
    }
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json({ success: true, products });
  })
);

// @desc    Get all orders
// @route   GET /api/admin/orders
router.get(
  '/orders',
  asyncHandler(async (req, res) => {
    if (!isDbConnected()) {
      return res.json({ success: true, orders: store.getOrders() });
    }
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  })
);

// @desc    Get all users
// @route   GET /api/admin/users
router.get(
  '/users',
  asyncHandler(async (req, res) => {
    if (!isDbConnected()) {
      const users = store.getUsers().map(({ password, ...u }) => u);
      return res.json({ success: true, users });
    }
    const users = await User.find({}).sort({ createdAt: -1 });
    res.json({ success: true, users });
  })
);

// @desc    Dashboard summary stats
// @route   GET /api/admin/stats
router.get(
  '/stats',
  asyncHandler(async (req, res) => {
    if (!isDbConnected()) {
      return res.json({
        success: true,
        stats: store.getStats(),
      });
    }

    const [totalProducts, totalOrders, totalUsers, orders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments(),
      Order.find({ status: { $ne: 'cancelled' } }),
    ]);

    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);

    res.json({
      success: true,
      stats: { totalProducts, totalOrders, totalUsers, totalRevenue: Number(totalRevenue.toFixed(2)) },
    });
  })
);

module.exports = router;
