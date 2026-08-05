const express = require('express');
const router = express.Router();
const Helper = require('../models/Helper');

router.get('/', async (req, res) => {
  try {
    const { category, pincode, shiftType, maxPerMinRate } = req.query;
    let query = {};

    if (category) query.category = category;
    if (shiftType) query.shiftType = shiftType;
    if (maxPerMinRate) query.perMinuteRate = { $lte: Number(maxPerMinRate) };

    let helpers = await Helper.find(query).populate('userId', 'name email phone pincode address');

    if (pincode) {
      helpers = helpers.filter(h => h.userId && h.userId.pincode === pincode);
    }

    res.json(helpers);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving helpers.' });
  }
});

module.exports = router;