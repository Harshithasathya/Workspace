
const express = require("express");
const router = express.Router();
const store = require("../data/store");

const makeId = () =>
  `agent-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// Get all agents
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.agents.length,
    agents: store.agents
  });
});

// Get agent by ID
router.get("/:id", (req, res) => {
  const agent = store.agents.find(
    (item) => item.id === req.params.id
  );

  if (!agent) {
    return res.status(404).json({
      success: false,
      message: "AI agent not found"
    });
  }

  res.json({ success: true, agent });
});

// Create AI agent
router.post("/", (req, res) => {
  const { name, description, organizationId, model } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid agent name is required"
    });
  }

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

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Description must be text"
    });
  }

  if (model !== undefined && typeof model !== "string") {
    return res.status(400).json({
      success: false,
      message: "Model must be text"
    });
  }

  const agent = {
    id: makeId(),
    organizationId,
    name: name.trim(),
    description: description || "",
    model: model || "Default Model",
    status: "Draft",
    createdAt: new Date().toISOString()
  };

  store.agents.push(agent);

  res.status(201).json({
    success: true,
    message: "AI agent created successfully",
    agent
  });
});

// Update agent
router.put("/:id", (req, res) => {
  const agent = store.agents.find(
    (item) => item.id === req.params.id
  );

  if (!agent) {
    return res.status(404).json({
      success: false,
      message: "AI agent not found"
    });
  }

  const { name, description, model, status } = req.body;

  if (name !== undefined) {
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid agent name"
      });
    }

    agent.name = name.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be text"
      });
    }

    agent.description = description;
  }

  if (model !== undefined) {
    if (typeof model !== "string" || !model.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid model"
      });
    }

    agent.model = model.trim();
  }

  if (status !== undefined) {
    if (!["Draft", "Active", "Paused"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Draft, Active or Paused"
      });
    }

    agent.status = status;
  }

  res.json({
    success: true,
    message: "AI agent updated successfully",
    agent
  });
});

// Delete agent
router.delete("/:id", (req, res) => {
  const index = store.agents.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "AI agent not found"
    });
  }

  store.agents.splice(index, 1);

  res.json({
    success: true,
    message: "AI agent deleted successfully"
  });
});

module.exports = router;
