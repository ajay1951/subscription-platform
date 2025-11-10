const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');

// @route   POST api/payments/create-checkout-session
// @desc    Create a stripe checkout session
// @access  Private
router.post('/create-checkout-session', auth, async (req, res) => {
  const { priceId } = req.body; // e.g., price_12345

  try {
    const user = await User.findById(req.user.id);

    // If user is not a stripe customer yet, create one
    if (!user.subscription.stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
      });
      user.subscription.stripeCustomerId = customer.id;
      await user.save();
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer: user.subscription.stripeCustomerId,
      line_items: [{
        price: priceId,
        quantity: 1,
      }],
      // Make sure to replace these with your frontend URLs
      success_url: `${process.env.CLIENT_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/pricing`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;