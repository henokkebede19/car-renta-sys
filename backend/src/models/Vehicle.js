const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: Number,
  color: String,
  vin: { type: String, unique: true, sparse: true },
  licensePlate: { type: String, unique: true, sparse: true },
  category: { type: String, enum: ['Economy', 'Compact', 'SUV', 'Luxury', 'Van', 'Other'] },
  specifications: {
    seats: Number,
    transmission: { type: String, enum: ['Automatic', 'Manual'] },
    fuelType: String,
    mileage: Number,
  },
  pricing: {
    daily: { type: Number, required: true },
    weekly: Number,
    monthly: Number,
  },
  status: { 
    type: String, 
    enum: ['Available', 'Rented', 'Maintenance', 'Cleaning', 'OutOfService'], 
    default: 'Available' 
  },
  images: [String], // Cloudinary URLs
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Location' },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Vehicle', vehicleSchema);