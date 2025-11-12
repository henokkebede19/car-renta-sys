const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  createMaintenance,
  getAllMaintenance,
  getMaintenanceById,
  updateMaintenance,
  deleteMaintenance
} = require('../controllers/maintenanceController');

// Create maintenance record (admin only)
router.post('/', protect, admin, createMaintenance);

// Get all maintenance records (admin only)
router.get('/', protect, admin, getAllMaintenance);

// Get maintenance by ID (admin only)
router.get('/:id', protect, admin, getMaintenanceById);

// Update maintenance record (admin only)
router.put('/:id', protect, admin, updateMaintenance);

// Delete maintenance record (admin only)
router.delete('/:id', protect, admin, deleteMaintenance);

module.exports = router;