const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// @route POST /api/payments/checkout
// Simulated Instant Gateway (Card / UPI / NetBanking)
router.post('/checkout', auth, async (req, res) => {
  try {
    const { bookingId, paymentMethod, amount } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Target booking not found.' });
    }

    const transactionId = `TXN_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    const newPayment = new Payment({
      bookingId,
      payerId: req.user.id,
      helperId: booking.helperId,
      amount,
      paymentMethod: paymentMethod || 'Card',
      transactionId,
      status: 'Success'
    });

    await newPayment.save();

    // Upgrade Booking Payment Status
    booking.paymentStatus = 'Paid';
    booking.status = 'Accepted';
    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Payment processed successfully in secure escrow.',
      transactionId,
      payment: newPayment
    });
  } catch (err) {
    console.error('Payment Error:', err);
    res.status(500).json({ message: 'Transaction failure in simulated gateway.' });
  }
});

module.exports = router;