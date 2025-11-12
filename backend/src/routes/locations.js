const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  createLocation,
  getAllLocations,
  getLocationById,
  updateLocation,
  deleteLocation
} = require('../controllers/locationController');

// Create location (admin only)
router.post('/', protect, admin, createLocation);

// Get all locations
router.get('/', getAllLocations);

// Get location by ID
router.get('/:id', getLocationById);

// Update location (admin only)
router.put('/:id', protect, admin, updateLocation);

// Delete location (admin only)
router.delete('/:id', protect, admin, deleteLocation);

module.exports = router;