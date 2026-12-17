
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to MediCore Hospital Management API",
    status: "Running",
  });
});

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MediCore API is healthy",
  });
});

app.listen(PORT, () => {
  console.log(`MediCore API running at http://localhost:${PORT}`);
});
