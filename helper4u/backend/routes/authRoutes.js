const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Helper = require('../models/Helper');
const upload = require('../middleware/upload');

router.post('/register', upload.single('avatar'), async (req, res) => {
  try {
    const { name, email, password, phone, role, pincode, address, category, experienceYears, perMinuteRate, hourlyRate, monthlyRate } = req.body;

    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || 'household',
      pincode,
      address: address || ''
    });

    const savedUser = await newUser.save();
    let avatarUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : undefined;

    if (role === 'helper') {
      const defaultAvatars = [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
      ];
      
      const newHelper = new Helper({
        userId: savedUser._id,
        category: category || 'Maid',
        avatar: avatarUrl || defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)],
        experienceYears: Number(experienceYears) || 2,
        perMinuteRate: Number(perMinuteRate) || 2.5,
        hourlyRate: Number(hourlyRate) || 150,
        monthlyRate: Number(monthlyRate) || 8500,
        skills: ['Deep Cleaning', 'Sanitization', 'Child Safety']
      });
      await newHelper.save();
    }

    const payload = { id: savedUser._id, role: savedUser.role, name: savedUser.name };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ token, user: payload });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ message: 'Server failure during user onboarding.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

    const payload = { id: user._id, role: user.role, name: user.name };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: payload });
  } catch (err) {
    res.status(500).json({ message: 'Server login error.' });
  }
});

module.exports = router;