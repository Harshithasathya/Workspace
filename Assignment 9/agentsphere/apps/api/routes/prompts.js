
const express = require("express");
const router = express.Router();
const store = require("../data/store");

const makeId = () =>
  `prompt-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// Get all prompts
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.prompts.length,
    prompts: store.prompts
  });
});

// Get prompt by ID
router.get("/:id", (req, res) => {
  const prompt = store.prompts.find(
    (item) => item.id === req.params.id
  );

  if (!prompt) {
    return res.status(404).json({
      success: false,
      message: "Prompt not found"
    });
  }

  res.json({ success: true, prompt });
});

// Create prompt version
router.post("/", (req, res) => {
  const { agentId, name, content, createdBy } = req.body;

  if (
    typeof agentId !== "string" ||
    !agentId.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Agent ID is required"
    });
  }

  const agent = store.agents.find(
    (item) => item.id === agentId
  );

  if (!agent) {
    return res.status(404).json({
      success: false,
      message: "AI agent not found"
    });
  }

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid prompt name is required"
    });
  }

  if (
    typeof content !== "string" ||
    !content.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Prompt content is required"
    });
  }

  const previousVersions = store.prompts.filter(
    (item) => item.agentId === agentId && item.name === name.trim()
  );

  const prompt = {
    id: makeId(),
    agentId,
    name: name.trim(),
    content: content.trim(),
    version: previousVersions.length + 1,
    createdBy: createdBy || "Admin",
    createdAt: new Date().toISOString()
  };

  store.prompts.push(prompt);

  res.status(201).json({
    success: true,
    message: "Prompt version created successfully",
    prompt
  });
});

// Delete prompt
router.delete("/:id", (req, res) => {
  const index = store.prompts.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Prompt not found"
    });
  }

  store.prompts.splice(index, 1);

  res.json({
    success: true,
    message: "Prompt deleted successfully"
  });
});

module.exports = router;
