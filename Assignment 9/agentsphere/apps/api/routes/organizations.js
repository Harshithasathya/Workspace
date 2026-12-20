
const express = require("express");
const router = express.Router();
const store = require("../data/store");

const makeId = () =>
  `org-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

// Get all organizations
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.organizations.length,
    organizations: store.organizations
  });
});

// Get organization by ID
router.get("/:id", (req, res) => {
  const organization = store.organizations.find(
    (item) => item.id === req.params.id
  );

  if (!organization) {
    return res.status(404).json({
      success: false,
      message: "Organization not found"
    });
  }

  res.json({
    success: true,
    organization
  });
});

// Create organization
router.post("/", (req, res) => {
  const { name, plan } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid organization name is required (maximum 100 characters)"
    });
  }

  const allowedPlans = ["Free", "Pro", "Enterprise"];

  if (plan !== undefined && !allowedPlans.includes(plan)) {
    return res.status(400).json({
      success: false,
      message: "Plan must be Free, Pro or Enterprise"
    });
  }

  const organization = {
    id: makeId(),
    name: name.trim(),
    plan: plan || "Free",
    status: "Active",
    createdAt: new Date().toISOString()
  };

  store.organizations.push(organization);

  res.status(201).json({
    success: true,
    message: "Organization created successfully",
    organization
  });
});

// Update organization
router.put("/:id", (req, res) => {
  const organization = store.organizations.find(
    (item) => item.id === req.params.id
  );

  if (!organization) {
    return res.status(404).json({
      success: false,
      message: "Organization not found"
    });
  }

  const { name, plan, status } = req.body;

  if (name !== undefined) {
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid organization name"
      });
    }

    organization.name = name.trim();
  }

  if (plan !== undefined) {
    if (!["Free", "Pro", "Enterprise"].includes(plan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription plan"
      });
    }

    organization.plan = plan;
  }

  if (status !== undefined) {
    if (!["Active", "Suspended"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Active or Suspended"
      });
    }

    organization.status = status;
  }

  res.json({
    success: true,
    message: "Organization updated successfully",
    organization
  });
});

// Delete organization
router.delete("/:id", (req, res) => {
  const index = store.organizations.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Organization not found"
    });
  }

  store.organizations.splice(index, 1);

  res.json({
    success: true,
    message: "Organization deleted successfully"
  });
});

module.exports = router;
