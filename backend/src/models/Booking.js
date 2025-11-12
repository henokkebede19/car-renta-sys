const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicle",
    required: true,
  },
  pickupLocationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
    required: true,
  },
  dropoffLocationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
    required: true,
  },
  pickupDate: { type: Date, required: true },
  returnDate: { type: Date, required: true },
  totalDays: Number,
  totalPrice: Number,

  // Customer Verification Information
  customerInfo: {
    idNumber: { type: String, required: true },
    idType: {
      type: String,
      enum: ["National ID", "Passport", "Driver License"],
      required: true,
    },
    driverLicenseNumber: { type: String, required: true },
    licenseExpiryDate: { type: Date, required: true },
    emergencyContact: { type: String, required: true },
    emergencyPhone: { type: String, required: true },
  },

  // Verification Status
  verificationStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  verificationDate: Date,
  verificationNotes: String,

  // Payment Information
  paymentMethod: {
    type: String,
    enum: ["Stripe", "Telebirr", "CBE Birr", "E-Birr"],
    default: "Stripe",
  },
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed", "Refunded"],
    default: "Pending",
  },
  paymentReference: String,
  paymentDate: Date,

  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
    default: "Pending",
  },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" },
  paymentSessionId: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Booking", bookingSchema);
