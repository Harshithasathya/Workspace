
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// Get all knowledge sources
router.get("/", (req, res) => {
  res.json({
    success: true,
    knowledgeSources: store.knowledgeSources
  });
});

// Get one knowledge source
router.get("/:id", (req, res) => {
  const source = store.knowledgeSources.find(
    (item) => item.id === req.params.id
  );

  if (!source) {
    return res.status(404).json({
      success: false,
      message: "Knowledge source not found"
    });
  }

  res.json({ success: true, source });
});

// Register a knowledge source
router.post("/", (req, res) => {
  const { organizationId, name, type, description } = req.body;

  if (!organizationId || !name || !type) {
    return res.status(400).json({
      success: false,
      message: "Organization ID, name and type are required"
    });
  }

  const organization = store.organizations.find(
    (item) => item.id === organizationId
  );

  if (!organization) {
    return res.status(400).json({
      success: false,
      message: "Invalid organization ID"
    });
  }

  if (typeof name !== "string" || !name.trim() || name.length > 100) {
    return res.status(400).json({
      success: false,
      message: "Name must be a non-empty string of at most 100 characters"
    });
  }

  const allowedTypes = ["PDF", "DOCX", "TXT", "URL", "CSV"];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Type must be PDF, DOCX, TXT, URL or CSV"
    });
  }

  const source = {
    id: `knowledge-${Date.now()}`,
    organizationId,
    name: name.trim(),
    type,
    description: description || "",
    status: "Registered",
    createdAt: new Date().toISOString()
  };

  store.knowledgeSources.push(source);

  res.status(201).json({
    success: true,
    message: "Knowledge source registered successfully",
    source
  });
});

// Update knowledge source status
router.patch("/:id/status", (req, res) => {
  const source = store.knowledgeSources.find(
    (item) => item.id === req.params.id
  );

  if (!source) {
    return res.status(404).json({
      success: false,
      message: "Knowledge source not found"
    });
  }

  const allowedStatuses = ["Registered", "Processing", "Ready", "Failed"];
  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid knowledge source status"
    });
  }

  source.status = status;

  res.json({
    success: true,
    message: "Knowledge source status updated",
    source
  });
});

// Delete knowledge source
router.delete("/:id", (req, res) => {
  const index = store.knowledgeSources.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Knowledge source not found"
    });
  }

  store.knowledgeSources.splice(index, 1);

  res.json({
    success: true,
    message: "Knowledge source deleted successfully"
  });
});

module.exports = router;
