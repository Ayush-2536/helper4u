const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  householdId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  helperId: { type: mongoose.Schema.Types.ObjectId, ref: 'Helper', required: true },
  serviceCategory: { type: String, required: true },
  billingType: { type: String, enum: ['per_minute', 'flat_rate'], default: 'flat_rate' },
  
  // Per-Minute Metrics
  durationMinutes: { type: Number, default: 60 },
  ratePerMinute: { type: Number, default: 0 },
  
  startDate: { type: Date, required: true },
  shiftDuration: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  
  paymentStatus: { 
    type: String, 
    enum: ['Unpaid', 'Escrow', 'Paid', 'Refunded'], 
    default: 'Unpaid' 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Accepted', 'In-Progress', 'Completed', 'Cancelled'], 
    default: 'Pending' 
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);