const express = require('express');
const router = express.Router();
const { createPaymentIntent, stripeWebhook } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// Webhook must be RAW body — handled in server.js before express.json()
router.post('/webhook', stripeWebhook);
router.post('/create-intent', protect, createPaymentIntent);

module.exports = router;
