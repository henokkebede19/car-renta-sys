const Maintenance = require("../models/Maintenance");

// Create maintenance record (admin/agent)
exports.createMaintenance = async (req, res) => {
  try {
    const { vehicleId, description, status, scheduledDate } = req.body;
    const maintenance = new Maintenance({
      vehicleId,
      description,
      status,
      scheduledDate,
    });
    await maintenance.save();
    res.status(201).json(maintenance);
  } catch (error) {
    res.status(500).json({ message: "Failed to create maintenance record", error });
  }
};

// Get all maintenance records
exports.getAllMaintenance = async (req, res) => {
  try {
    const maintenanceRecords = await Maintenance.find().populate("vehicleId");
    res.json(maintenanceRecords);
  } catch (error) {
    res.status(500).json({ message: "Failed to get maintenance records", error });
  }
};

// Get maintenance by ID
exports.getMaintenanceById = async (req, res) => {
  try {
    const maintenance = await Maintenance.findById(req.params.id).populate("vehicleId");
    if (!maintenance) return res.status(404).json({ message: "Maintenance record not found" });
    res.json(maintenance);
  } catch (error) {
    res.status(500).json({ message: "Failed to get maintenance record", error });
  }
};

// Update maintenance record
exports.updateMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("vehicleId");
    if (!maintenance) return res.status(404).json({ message: "Maintenance record not found" });
    res.json(maintenance);
  } catch (error) {
    res.status(500).json({ message: "Failed to update maintenance record", error });
  }
};

// Delete maintenance record
exports.deleteMaintenance = async (req, res) => {
  try {
    const maintenance = await Maintenance.findByIdAndDelete(req.params.id);
    if (!maintenance) return res.status(404).json({ message: "Maintenance record not found" });
    res.json({ message: "Maintenance record deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete maintenance record", error });
  }
};