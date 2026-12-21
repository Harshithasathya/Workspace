
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET all assignments
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.assignments.length,
    assignments: store.assignments
  });
});

// GET assignment by ID
router.get("/:id", (req, res) => {
  const assignment = store.assignments.find(
    (item) => item.id === req.params.id
  );

  if (!assignment) {
    return res.status(404).json({
      success: false,
      message: "Assignment not found"
    });
  }

  res.json({ success: true, assignment });
});

// CREATE shipment assignment
router.post("/", (req, res) => {
  const { shipmentId, vehicleId, driverId } = req.body;

  if (!shipmentId || !vehicleId || !driverId) {
    return res.status(400).json({
      success: false,
      message: "Shipment ID, vehicle ID and driver ID are required"
    });
  }

  const shipment = store.shipments.find(
    (item) => item.id === shipmentId
  );

  const vehicle = store.vehicles.find(
    (item) => item.id === vehicleId
  );

  const driver = store.drivers.find(
    (item) => item.id === driverId
  );

  if (!shipment) {
    return res.status(404).json({
      success: false,
      message: "Shipment not found"
    });
  }

  if (!vehicle) {
    return res.status(404).json({
      success: false,
      message: "Vehicle not found"
    });
  }

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: "Driver not found"
    });
  }

  if (shipment.status === "Delivered" || shipment.status === "Cancelled") {
    return res.status(400).json({
      success: false,
      message: "This shipment cannot be assigned"
    });
  }

  if (vehicle.status !== "Available") {
    return res.status(400).json({
      success: false,
      message: "Vehicle is not available"
    });
  }

  if (driver.status !== "Available") {
    return res.status(400).json({
      success: false,
      message: "Driver is not available"
    });
  }

  if (Number(shipment.weight || 0) > vehicle.capacity) {
    return res.status(400).json({
      success: false,
      message: "Shipment weight exceeds vehicle capacity"
    });
  }

  const assignment = {
    id: `ASN-${Date.now()}`,
    shipmentId,
    vehicleId,
    driverId,
    assignedAt: new Date().toISOString(),
    status: "Assigned"
  };

  store.assignments.push(assignment);

  shipment.status = "Dispatched";
  vehicle.status = "On Trip";
  driver.status = "On Duty";

  res.status(201).json({
    success: true,
    message: "Shipment assigned successfully",
    assignment
  });
});

// UPDATE assignment status
router.put("/:id", (req, res) => {
  const assignment = store.assignments.find(
    (item) => item.id === req.params.id
  );

  if (!assignment) {
    return res.status(404).json({
      success: false,
      message: "Assignment not found"
    });
  }

  const { status } = req.body;

  const allowedStatuses = [
    "Assigned",
    "In Progress",
    "Completed",
    "Cancelled"
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid assignment status"
    });
  }

  assignment.status = status;

  if (status === "Completed" || status === "Cancelled") {
    const vehicle = store.vehicles.find(
      (item) => item.id === assignment.vehicleId
    );

    const driver = store.drivers.find(
      (item) => item.id === assignment.driverId
    );

    if (vehicle) vehicle.status = "Available";
    if (driver) driver.status = "Available";
  }

  res.json({
    success: true,
    message: "Assignment updated successfully",
    assignment
  });
});

module.exports = router;
