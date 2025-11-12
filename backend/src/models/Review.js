const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Vehicle',
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent user from submitting more than one review per vehicle
reviewSchema.index({ user: 1, vehicle: 1 }, { unique: true });

// Calculate average rating for a vehicle
reviewSchema.statics.calculateAverageRating = async function (vehicleId) {
  const stats = await this.aggregate([
    {
      $match: { vehicle: vehicleId },
    },
    {
      $group: {
        _id: '$vehicle',
        averageRating: { $avg: '$rating' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  try {
    await this.model('Vehicle').findByIdAndUpdate(vehicleId, {
      rating: stats[0]?.averageRating || 0,
      numReviews: stats[0]?.numReviews || 0,
    });
  } catch (error) {
    console.error(error);
  }
};

// Calculate average rating after saving
reviewSchema.post('save', function () {
  this.constructor.calculateAverageRating(this.vehicle);
});

// Calculate average rating after removing
reviewSchema.post('remove', function () {
  this.constructor.calculateAverageRating(this.vehicle);
});

module.exports = mongoose.model('Review', reviewSchema);
