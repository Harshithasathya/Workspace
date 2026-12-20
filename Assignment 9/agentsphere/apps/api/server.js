
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Import API routes
const organizationRoutes = require("./routes/organizations");
const agentRoutes = require("./routes/agents");
const promptRoutes = require("./routes/prompts");
const toolRoutes = require("./routes/tools");
const knowledgeRoutes = require("./routes/knowledge");

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AgentSphere AI Platform API",
    status: "Running",
    version: "1.0.0"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AgentSphere backend is healthy",
    timestamp: new Date().toISOString()
  });
});

// Platform modules
app.get("/api/modules", (req, res) => {
  res.json({
    success: true,
    modules: [
      "Tenant Management",
      "AI Agent Builder",
      "Prompt Versions",
      "Tool Registry",
      "Knowledge Ingestion",
      "Knowledge Retrieval",
      "Execution Traces",
      "Provider Gateway",
      "Usage Limits",
      "Human Approval",
      "Billing Simulation"
    ]
  });
});

// Register API routes
app.use("/api/organizations", organizationRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/prompts", promptRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/knowledge", knowledgeRoutes);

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
  console.log(`AgentSphere API running at http://localhost:${PORT}`);
});
