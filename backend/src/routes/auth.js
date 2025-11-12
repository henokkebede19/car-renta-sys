const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", authController.register);
// Email verification (supports both GET and POST for flexibility)
router.get("/verify-email", authController.verifyEmail); // For email links
router.post("/verify-email", authController.verifyEmail); // For API calls
router.post("/login", authController.login);
router.get("/me", protect, authController.getMe);
router.post("/logout", authController.logout);
router.post("/request-password-reset", authController.requestPasswordReset);
router.post("/reset-password", authController.resetPassword);

module.exports = router;
