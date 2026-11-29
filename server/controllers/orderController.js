const mongoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const store = require('../data/store');

const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, itemsPrice, shippingPrice, discountAmount, totalPrice } =
    req.body;

  if (!items || items.length === 0) {
    res.status(400);
    throw new Error('No order items provided');
  }

  if (!isDbConnected()) {
    const order = store.createOrder({
      user: {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
      },
      items,
      shippingAddress,
      itemsPrice,
      shippingPrice: shippingPrice || 0,
      discountAmount: discountAmount || 0,
      totalPrice,
      status: 'pending',
    });
    return res.status(201).json({ success: true, order });
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    itemsPrice,
    shippingPrice: shippingPrice || 0,
    discountAmount: discountAmount || 0,
    totalPrice,
  });

  res.status(201).json({ success: true, order });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const orders = store.findOrdersByUser(req.user._id);
    return res.json({ success: true, orders });
  }

  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const order = store.findOrderById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    const orderUserId =
      order.user && order.user._id
        ? order.user._id.toString()
        : (order.user || '').toString();

    if (orderUserId !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to view this order');
    }

    return res.json({ success: true, order });
  }

  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Ensure the order belongs to the user (or they're admin)
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, order });
});

// @desc    Mark order as paid (called by Stripe webhook or checkout)
// @route   PUT /api/orders/:id/pay
// @access  Private (internal/webhook)
const markOrderPaid = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const order = store.updateOrder(req.params.id, {
      status: 'paid',
      isPaid: true,
      paidAt: new Date(),
      stripePaymentIntentId: req.body.paymentIntentId || 'pi_test_' + Date.now(),
    });

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    return res.json({ success: true, order });
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = 'paid';
  order.paidAt = new Date();
  order.stripePaymentIntentId = req.body.paymentIntentId || '';
  await order.save();

  res.json({ success: true, order });
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
// @access  Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!isDbConnected()) {
    const updates = {
      status,
      ...(status === 'delivered' ? { deliveredAt: new Date() } : {}),
    };
    const order = store.updateOrder(req.params.id, updates);
    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }
    return res.json({ success: true, order });
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status, ...(status === 'delivered' ? { deliveredAt: new Date() } : {}) },
    { new: true }
  );

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json({ success: true, order });
});

module.exports = { createOrder, getMyOrders, getOrderById, markOrderPaid, updateOrderStatus };
