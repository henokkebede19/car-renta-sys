const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth");
const {
  createStripeSession,
  createEthiopianPayment,
  confirmEthiopianPayment,
} = require("../controllers/paymentController");

// Create Stripe session (protected route)
router.post("/stripe-session", protect, createStripeSession);

// Create Ethiopian payment (Telebirr, CBE Birr, E-Birr)
router.post("/ethiopian-payment", protect, createEthiopianPayment);

// Confirm Ethiopian payment (admin only)
router.post("/confirm-payment", protect, admin, confirmEthiopianPayment);

module.exports = router;
