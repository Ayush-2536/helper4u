const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { helperId, serviceCategory, billingType, durationMinutes, ratePerMinute, startDate, shiftDuration, totalAmount } = req.body;

    // Calculate actual total if per-minute rate selected
    let computedAmount = totalAmount;
    if (billingType === 'per_minute') {
      computedAmount = Number(durationMinutes) * Number(ratePerMinute);
    }

    const newBooking = new Booking({
      householdId: req.user.id,
      helperId,
      serviceCategory,
      billingType: billingType || 'flat_rate',
      durationMinutes: durationMinutes || 60,
      ratePerMinute: ratePerMinute || 0,
      startDate: startDate || new Date(),
      shiftDuration: shiftDuration || 'Express',
      totalAmount: computedAmount
    });

    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    console.error('Booking Creation Error:', err);
    res.status(500).json({ message: 'Server error processing booking.' });
  }
});

router.get('/my-bookings', auth, async (req, res) => {
  try {
    let bookings;
    if (req.user.role === 'household') {
      bookings = await Booking.find({ householdId: req.user.id })
        .populate({
          path: 'helperId',
          populate: { path: 'userId', select: 'name phone email' }
        });
    } else {
      const Helper = require('../models/Helper');
      const helperDoc = await Helper.findOne({ userId: req.user.id });
      if (!helperDoc) return res.json([]);
      
      bookings = await Booking.find({ helperId: helperDoc._id })
        .populate('householdId', 'name phone email address pincode');
    }

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error retrieving bookings.' });
  }
});

router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });

    booking.status = status;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error updating status.' });
  }
});

module.exports = router;