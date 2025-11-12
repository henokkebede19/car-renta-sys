const Review = require('../models/Review');
const asyncHandler = require('express-async-handler');

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
exports.getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({}).populate('user', 'name');
  res.json(reviews);
});

// @desc    Get single review
// @route   GET /api/reviews/:id
// @access  Public
exports.getReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id).populate('user', 'name');
  
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  
  res.json(review);
});

// @desc    Create review
// @route   POST /api/reviews
// @access  Private
exports.addReview = asyncHandler(async (req, res) => {
  const { rating, comment, vehicle } = req.body;
  
  const review = new Review({
    user: req.user._id,
    rating,
    comment,
    vehicle
  });
  
  const createdReview = await review.save();
  res.status(201).json(createdReview);
});

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private
exports.updateReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  
  const review = await Review.findById(req.params.id);
  
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  
  // Check if user is the review owner
  if (review.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this review');
  }
  
  review.rating = rating || review.rating;
  review.comment = comment || review.comment;
  
  const updatedReview = await review.save();
  res.json(updatedReview);
});

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
exports.deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  
  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }
  
  // Check if user is the review owner or admin
  if (review.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(401);
    throw new Error('Not authorized to delete this review');
  }
  
  await review.remove();
  res.json({ message: 'Review removed' });
});
