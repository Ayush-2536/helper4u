const upload = require("../middleware/upload");
const User = require("../models/User");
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
router.post(
  "/apply",
  upload.fields([
    { name: "aadhaarFront", maxCount: 1 },
    { name: "aadhaarBack", maxCount: 1 },
    { name: "selfie", maxCount: 1 },
    { name: "experienceCertificate", maxCount: 1 },
    { name: "policeVerification", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        userId,
        category,
        experienceYears
      } = req.body;

      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const helper = new Helper({
        userId,
        category,
        experienceYears,

        aadhaarFront: req.files.aadhaarFront
          ? req.files.aadhaarFront[0].filename
          : "",

        aadhaarBack: req.files.aadhaarBack
          ? req.files.aadhaarBack[0].filename
          : "",

        selfie: req.files.selfie
          ? req.files.selfie[0].filename
          : "",

        experienceCertificate: req.files.experienceCertificate
          ? req.files.experienceCertificate[0].filename
          : "",

        policeVerification: req.files.policeVerification
          ? req.files.policeVerification[0].filename
          : "",

        verificationStatus: "Pending",
      });

      await helper.save();

      res.status(201).json({
        success: true,
        message: "Application submitted successfully.",
      });

    } catch (err) {
      console.error(err);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
);

module.exports = router;
