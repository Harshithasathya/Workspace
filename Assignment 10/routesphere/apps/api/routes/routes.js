
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET all routes
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.routes.length,
    routes: store.routes
  });
});

// GET route by ID
router.get("/:id", (req, res) => {
  const route = store.routes.find(
    (item) => item.id === req.params.id
  );

  if (!route) {
    return res.status(404).json({
      success: false,
      message: "Route not found"
    });
  }

  res.json({ success: true, route });
});

// CREATE a delivery route
router.post("/", (req, res) => {
  const { name, origin, destination, stops, distance, estimatedTime } = req.body;

  if (!name || !origin || !destination) {
    return res.status(400).json({
      success: false,
      message: "Route name, origin and destination are required"
    });
  }

  if (origin.trim().toLowerCase() === destination.trim().toLowerCase()) {
    return res.status(400).json({
      success: false,
      message: "Origin and destination must be different"
    });
  }

  if (distance !== undefined &&
      (!Number.isFinite(Number(distance)) || Number(distance) <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Distance must be a positive number"
    });
  }

  if (stops !== undefined && !Array.isArray(stops)) {
    return res.status(400).json({
      success: false,
      message: "Stops must be an array"
    });
  }

  const route = {
    id: `RTE-${Date.now()}`,
    name: name.trim(),
    origin: origin.trim(),
    destination: destination.trim(),
    stops: stops || [],
    distance: distance === undefined ? null : Number(distance),
    estimatedTime: estimatedTime || "Not calculated",
    status: "Planned",
    createdAt: new Date().toISOString()
  };

  store.routes.push(route);

  res.status(201).json({
    success: true,
    message: "Delivery route created successfully",
    route
  });
});

// UPDATE route
router.put("/:id", (req, res) => {
  const route = store.routes.find(
    (item) => item.id === req.params.id
  );

  if (!route) {
    return res.status(404).json({
      success: false,
      message: "Route not found"
    });
  }

  const { name, origin, destination, stops, distance, estimatedTime, status } = req.body;

  if (distance !== undefined &&
      (!Number.isFinite(Number(distance)) || Number(distance) <= 0)) {
    return res.status(400).json({
      success: false,
      message: "Distance must be a positive number"
    });
  }

  if (stops !== undefined && !Array.isArray(stops)) {
    return res.status(400).json({
      success: false,
      message: "Stops must be an array"
    });
  }

  const nextOrigin = origin === undefined ? route.origin : String(origin).trim();
  const nextDestination = destination === undefined ? route.destination : String(destination).trim();

  if (nextOrigin.toLowerCase() === nextDestination.toLowerCase()) {
    return res.status(400).json({
      success: false,
      message: "Origin and destination must be different"
    });
  }

  if (status !== undefined &&
      !["Planned", "Active", "Completed", "Cancelled"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid route status"
    });
  }

  if (name !== undefined) route.name = String(name).trim();
  route.origin = nextOrigin;
  route.destination = nextDestination;

  if (stops !== undefined) route.stops = stops;
  if (distance !== undefined) route.distance = Number(distance);
  if (estimatedTime !== undefined) route.estimatedTime = estimatedTime;
  if (status !== undefined) route.status = status;

  res.json({
    success: true,
    message: "Route updated successfully",
    route
  });
});

// DELETE route
router.delete("/:id", (req, res) => {
  const index = store.routes.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Route not found"
    });
  }

  const deletedRoute = store.routes.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Route deleted successfully",
    route: deletedRoute
  });
});

module.exports = router;
