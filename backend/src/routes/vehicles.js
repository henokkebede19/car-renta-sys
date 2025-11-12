const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/auth");
const {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
  updateVehicleStatus,
} = require("../controllers/vehicleController");

// Create a new vehicle (admin only)
router.post("/", protect, admin, createVehicle);

// Get all vehicles
router.get("/", getVehicles);

// Get single vehicle
router.get("/:id", getVehicleById);

// Update vehicle (admin only)
router.put("/:id", protect, admin, updateVehicle);

// Update vehicle status (admin only)
router.patch("/:id/status", protect, admin, updateVehicleStatus);

// Delete vehicle (admin only)
router.delete("/:id", protect, admin, deleteVehicle);

module.exports = router;
