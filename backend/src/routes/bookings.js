const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth");
const {
  createBooking,
  getAllBookings,
  getMyBookings,
  getBookingById,
  verifyBooking,
  getPendingBookings,
} = require("../controllers/bookingController");

// Create a new booking (protected route)
router.post("/", protect, createBooking);

// Get all bookings (admin only)
router.get("/", protect, admin, getAllBookings);

// Get pending bookings for verification (admin only)
router.get("/pending", protect, admin, getPendingBookings);

// Get current user's bookings
router.get("/my", protect, getMyBookings);

// Verify/Approve booking (admin only)
router.patch("/:id/verify", protect, admin, verifyBooking);

// Get single booking by ID
router.get("/:id", protect, getBookingById);

module.exports = router;
