
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// Get all shipments
router.get("/", (req, res) => {
  const { status, search } = req.query;

  let shipments = [...store.shipments];

  if (status) {
    shipments = shipments.filter(
      (shipment) =>
        shipment.status.toLowerCase() === String(status).toLowerCase()
    );
  }

  if (search) {
    const term = String(search).toLowerCase();

    shipments = shipments.filter(
      (shipment) =>
        shipment.id.toLowerCase().includes(term) ||
        shipment.customerName.toLowerCase().includes(term) ||
        shipment.origin.toLowerCase().includes(term) ||
        shipment.destination.toLowerCase().includes(term)
    );
  }

  res.json({
    success: true,
    count: shipments.length,
    shipments
  });
});

// Get shipment by ID
router.get("/:id", (req, res) => {
  const shipment = store.shipments.find(
    (item) => item.id === req.params.id
  );

  if (!shipment) {
    return res.status(404).json({
      success: false,
      message: "Shipment not found"
    });
  }

  res.json({ success: true, shipment });
});

// Create shipment
router.post("/", (req, res) => {
  const {
    customerName,
    origin,
    destination,
    priority,
    weight
  } = req.body;

  if (
    typeof customerName !== "string" ||
    !customerName.trim() ||
    typeof origin !== "string" ||
    !origin.trim() ||
    typeof destination !== "string" ||
    !destination.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Customer name, origin and destination are required"
    });
  }

  if (origin.trim().toLowerCase() === destination.trim().toLowerCase()) {
    return res.status(400).json({
      success: false,
      message: "Origin and destination must be different"
    });
  }

  if (
    weight !== undefined &&
    (!Number.isFinite(weight) || weight <= 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Weight must be a positive number"
    });
  }

  const allowedPriorities = ["High", "Normal", "Low"];

  if (priority && !allowedPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Priority must be High, Normal or Low"
    });
  }

  const shipment = {
    id: `SHP-${Date.now()}`,
    customerName: customerName.trim(),
    origin: origin.trim(),
    destination: destination.trim(),
    status: "Pending",
    priority: priority || "Normal",
    weight: weight || 0,
    createdAt: new Date().toISOString()
  };

  store.shipments.push(shipment);

  res.status(201).json({
    success: true,
    message: "Shipment created successfully",
    shipment
  });
});

// Update shipment
router.put("/:id", (req, res) => {
  const shipment = store.shipments.find(
    (item) => item.id === req.params.id
  );

  if (!shipment) {
    return res.status(404).json({
      success: false,
      message: "Shipment not found"
    });
  }

  const { customerName, origin, destination, priority, weight, status } =
    req.body;

  const allowedStatuses = [
    "Pending",
    "Dispatched",
    "In Transit",
    "Delivered",
    "Cancelled"
  ];

  const allowedPriorities = ["High", "Normal", "Low"];

  if (
    customerName !== undefined &&
    (typeof customerName !== "string" || !customerName.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Customer name must be a non-empty string"
    });
  }

  if (
    origin !== undefined &&
    (typeof origin !== "string" || !origin.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Origin must be a non-empty string"
    });
  }

  if (
    destination !== undefined &&
    (typeof destination !== "string" || !destination.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Destination must be a non-empty string"
    });
  }

  const newOrigin = origin === undefined ? shipment.origin : origin.trim();
  const newDestination =
    destination === undefined ? shipment.destination : destination.trim();

  if (newOrigin.toLowerCase() === newDestination.toLowerCase()) {
    return res.status(400).json({
      success: false,
      message: "Origin and destination must be different"
    });
  }

  if (
    weight !== undefined &&
    (!Number.isFinite(weight) || weight <= 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Weight must be a positive number"
    });
  }

  if (priority !== undefined && !allowedPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Invalid priority"
    });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid shipment status"
    });
  }

  if (customerName !== undefined) shipment.customerName = customerName.trim();
  if (origin !== undefined) shipment.origin = origin.trim();
  if (destination !== undefined) shipment.destination = destination.trim();
  if (priority !== undefined) shipment.priority = priority;
  if (weight !== undefined) shipment.weight = weight;
  if (status !== undefined) shipment.status = status;

  res.json({
    success: true,
    message: "Shipment updated successfully",
    shipment
  });
});

// Delete shipment
router.delete("/:id", (req, res) => {
  const index = store.shipments.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Shipment not found"
    });
  }

  store.shipments.splice(index, 1);

  res.json({
    success: true,
    message: "Shipment deleted successfully"
  });
});

module.exports = router;
