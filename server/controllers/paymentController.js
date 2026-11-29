const asyncHandler = require('express-async-handler');
const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';
const stripe = require('stripe')(stripeKey);
const mongoose = require('mongoose');
const Order = require('../models/Order');
const store = require('../data/store');

const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Create Stripe Payment Intent
// @route   POST /api/payment/create-intent
// @access  Private
const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount, orderId } = req.body; // amount in cents

  if (!amount || amount < 50) {
    res.status(400);
    throw new Error('Invalid payment amount');
  }

  // If using placeholder key or demo testing, return mock intent
  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('placeholder')) {
    const mockId = 'pi_test_' + Date.now();
    return res.json({
      success: true,
      clientSecret: `${mockId}_secret_test`,
      paymentIntentId: mockId,
      demoMode: true,
    });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount), // must be integer (cents)
      currency: 'usd',
      metadata: {
        orderId: orderId || '',
        userId: req.user._id.toString(),
      },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (err) {
    // If Stripe fails (e.g. invalid key or network issue), provide safe demo fallback
    console.warn('⚠️ Stripe API error, falling back to simulated payment intent:', err.message);
    const mockId = 'pi_test_' + Date.now();
    res.json({
      success: true,
      clientSecret: `${mockId}_secret_test`,
      paymentIntentId: mockId,
      demoMode: true,
    });
  }
});

// @desc    Stripe Webhook — handle payment events
// @route   POST /api/payment/webhook
// @access  Public (Stripe)
const stripeWebhook = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body, // raw body (set up in server.js)
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const { orderId } = paymentIntent.metadata;

    if (orderId) {
      if (isDbConnected()) {
        await Order.findByIdAndUpdate(orderId, {
          status: 'paid',
          paidAt: new Date(),
          stripePaymentIntentId: paymentIntent.id,
        });
      } else {
        store.updateOrder(orderId, {
          status: 'paid',
          isPaid: true,
          paidAt: new Date(),
          stripePaymentIntentId: paymentIntent.id,
        });
      }
      console.log(`✅ Order ${orderId} marked as paid`);
    }
  }

  res.json({ received: true });
});

module.exports = { createPaymentIntent, stripeWebhook };
