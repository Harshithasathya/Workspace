
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5006;

// Middleware
app.use(cors());
app.use(express.json());

// Import API routes
const shipmentRoutes = require("./routes/shipments");
const fleetRoutes = require("./routes/fleet");
const driverRoutes = require("./routes/drivers");
const assignmentRoutes = require("./routes/assignments");
const routePlanningRoutes = require("./routes/routes");

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to RouteSphere Logistics Platform API",
    status: "Running",
    version: "1.0.0"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RouteSphere backend is healthy",
    timestamp: new Date().toISOString()
  });
});

// Available modules
app.get("/api/modules", (req, res) => {
  res.json({
    success: true,
    modules: [
      "Shipment Management",
      "Fleet Management",
      "Driver Management",
      "Shipment Assignment",
      "Route Planning",
      "GPS Tracking",
      "ETA Management",
      "Dispatch Management",
      "Delivery Proof",
      "Vehicle Maintenance",
      "Notifications",
      "Analytics"
    ]
  });
});

// API routes
app.use("/api/shipments", shipmentRoutes);
app.use("/api/fleet", fleetRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/routes", routePlanningRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("API Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`RouteSphere API running at http://localhost:${PORT}`);
});
