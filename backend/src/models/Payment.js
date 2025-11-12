const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  paymentMethod: String,
  paymentGateway: { type: String, enum: ['Stripe', 'PayPal'], default: 'Stripe' },
  transactionId: String,
  status: { type: String, enum: ['Pending', 'Completed', 'Refunded'], default: 'Pending' },
  invoiceUrl: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Payment', paymentSchema);