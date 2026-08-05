const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  payerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  helperId: { type: mongoose.Schema.Types.ObjectId, ref: 'Helper', required: true },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['Card', 'UPI', 'NetBanking', 'Wallet'], required: true },
  transactionId: { type: String, required: true, unique: true },
  status: { type: String, enum: ['Success', 'Failed', 'Pending'], default: 'Success' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', PaymentSchema);