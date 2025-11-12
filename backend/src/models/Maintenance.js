const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  description: String,
  scheduledDate: Date,
  completedDate: Date,
  cost: Number,
  status: { type: String, enum: ['Scheduled', 'InProgress', 'Completed'], default: 'Scheduled' },
  damagePhotos: [String], // Cloudinary URLs
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);