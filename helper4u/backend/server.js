const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const helperRoutes = require('./routes/helperRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();

app.use(express.json());
app.use(cors());

// Serve statically uploaded media files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Register API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/helpers', helperRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);

// Catch-all error handler: without this, errors thrown inside middleware
// (e.g. multer file validation, a missing uploads folder) fall through to
// Express's default HTML error page, which the frontend can't parse into
// a useful message.
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Unexpected server error.' });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/helper4u_db';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Database Connected with Billing Schema');
    app.listen(PORT, () => console.log(`Enterprise Backend Active on Port ${PORT}`));
  })
  .catch(err => console.error('Database connection error:', err));
