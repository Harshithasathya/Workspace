
const express = require("express");
const router = express.Router();
const store = require("../data/store");

const makeId = () =>
  `tool-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// Get all registered tools
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.tools.length,
    tools: store.tools
  });
});

// Get tool by ID
router.get("/:id", (req, res) => {
  const tool = store.tools.find(
    (item) => item.id === req.params.id
  );

  if (!tool) {
    return res.status(404).json({
      success: false,
      message: "Tool not found"
    });
  }

  res.json({ success: true, tool });
});

// Register a new tool
router.post("/", (req, res) => {
  const { organizationId, name, description, endpoint, method } = req.body;

  if (
    typeof organizationId !== "string" ||
    !organizationId.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Organization ID is required"
    });
  }

  const organization = store.organizations.find(
    (item) => item.id === organizationId
  );

  if (!organization) {
    return res.status(404).json({
      success: false,
      message: "Organization not found"
    });
  }

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid tool name is required"
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Description must be text"
    });
  }

  if (endpoint !== undefined) {
    if (typeof endpoint !== "string") {
      return res.status(400).json({
        success: false,
        message: "Endpoint must be text"
      });
    }

    try {
      const parsed = new URL(endpoint);

      if (!["https:", "http:"].includes(parsed.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      return res.status(400).json({
        success: false,
        message: "A valid HTTP or HTTPS endpoint is required"
      });
    }
  }

  const allowedMethods = ["GET", "POST", "PUT", "DELETE"];
  const selectedMethod = method || "GET";

  if (!allowedMethods.includes(selectedMethod)) {
    return res.status(400).json({
      success: false,
      message: "Unsupported HTTP method"
    });
  }

  const tool = {
    id: makeId(),
    organizationId,
    name: name.trim(),
    description: description || "",
    endpoint: endpoint || "",
    method: selectedMethod,
    status: "Inactive",
    createdAt: new Date().toISOString()
  };

  store.tools.push(tool);

  res.status(201).json({
    success: true,
    message: "Tool registered successfully",
    tool
  });
});

// Update tool status
router.patch("/:id/status", (req, res) => {
  const tool = store.tools.find(
    (item) => item.id === req.params.id
  );

  if (!tool) {
    return res.status(404).json({
      success: false,
      message: "Tool not found"
    });
  }

  const { status } = req.body;

  if (!["Active", "Inactive"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be Active or Inactive"
    });
  }

  tool.status = status;

  res.json({
    success: true,
    message: "Tool status updated successfully",
    tool
  });
});

// Delete tool
router.delete("/:id", (req, res) => {
  const index = store.tools.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Tool not found"
    });
  }

  store.tools.splice(index, 1);

  res.json({
    success: true,
    message: "Tool deleted successfully"
  });
});

module.exports = router;
