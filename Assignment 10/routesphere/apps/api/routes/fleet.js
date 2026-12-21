
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET all vehicles
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.vehicles.length,
    vehicles: store.vehicles
  });
});

// GET vehicle by ID
router.get("/:id", (req, res) => {
  const vehicle = store.vehicles.find(
    (item) => item.id === req.params.id
  );

  if (!vehicle) {
    return res.status(404).json({
      success: false,
      message: "Vehicle not found"
    });
  }

  res.json({ success: true, vehicle });
});

// ADD a vehicle
router.post("/", (req, res) => {
  const { registrationNumber, type, capacity } = req.body;

  if (!registrationNumber || !type || !capacity) {
    return res.status(400).json({
      success: false,
      message: "Registration number, type and capacity are required"
    });
  }

  if (Number(capacity) <= 0 || !Number.isFinite(Number(capacity))) {
    return res.status(400).json({
      success: false,
      message: "Capacity must be a positive number"
    });
  }

  const exists = store.vehicles.some(
    (vehicle) =>
      vehicle.registrationNumber.toLowerCase() ===
      registrationNumber.trim().toLowerCase()
  );

  if (exists) {
    return res.status(409).json({
      success: false,
      message: "Vehicle registration number already exists"
    });
  }

  const vehicle = {
    id: `VEH-${Date.now()}`,
    registrationNumber: registrationNumber.trim(),
    type: type.trim(),
    capacity: Number(capacity),
    status: "Available"
  };

  store.vehicles.push(vehicle);

  res.status(201).json({
    success: true,
    message: "Vehicle added successfully",
    vehicle
  });
});

// UPDATE vehicle
router.put("/:id", (req, res) => {
  const vehicle = store.vehicles.find(
    (item) => item.id === req.params.id
  );

  if (!vehicle) {
    return res.status(404).json({
      success: false,
      message: "Vehicle not found"
    });
  }

  const { registrationNumber, type, capacity, status } = req.body;

  if (capacity !== undefined &&
      (!Number.isFinite(Number(capacity)) || Number(capacity) <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Capacity must be a positive number"
    });
  }

  if (status !== undefined &&
      !["Available", "On Trip", "Under Maintenance"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid vehicle status"
    });
  }

  if (registrationNumber !== undefined) {
    const duplicate = store.vehicles.some(
      (item) =>
        item.id !== vehicle.id &&
        item.registrationNumber.toLowerCase() ===
          String(registrationNumber).trim().toLowerCase()
    );

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Vehicle registration number already exists"
      });
    }

    vehicle.registrationNumber = String(registrationNumber).trim();
  }

  if (type !== undefined) vehicle.type = String(type).trim();
  if (capacity !== undefined) vehicle.capacity = Number(capacity);
  if (status !== undefined) vehicle.status = status;

  res.json({
    success: true,
    message: "Vehicle updated successfully",
    vehicle
  });
});

// DELETE vehicle
router.delete("/:id", (req, res) => {
  const index = store.vehicles.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Vehicle not found"
    });
  }

  const deletedVehicle = store.vehicles.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Vehicle deleted successfully",
    vehicle: deletedVehicle
  });
});

module.exports = router;
