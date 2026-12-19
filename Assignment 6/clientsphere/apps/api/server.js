
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

let leads = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    company: "TechNova",
    status: "New",
    source: "Website",
    score: 85,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@example.com",
    company: "CloudWorks",
    status: "Qualified",
    source: "Referral",
    score: 92,
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@example.com",
    company: "DataBridge",
    status: "Contacted",
    source: "LinkedIn",
    score: 76,
  },
];

let nextLeadId = 4;

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "ClientSphere CRM API is running",
    status: "success",
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "ClientSphere API" });
});

// Get all leads
app.get("/api/leads", (req, res) => {
  res.json({
    success: true,
    count: leads.length,
    data: leads,
  });
});

// Get one lead
app.get("/api/leads/:id", (req, res) => {
  const lead = leads.find((item) => item.id === Number(req.params.id));

  if (!lead) {
    return res.status(404).json({
      success: false,
      message: "Lead not found",
    });
  }

  res.json({ success: true, data: lead });
});

// Create a lead
app.post("/api/leads", (req, res) => {
  const { name, email, company, source } = req.body;

  if (!name || !email || !company) {
    return res.status(400).json({
      success: false,
      message: "Name, email and company are required",
    });
  }

  const lead = {
    id: nextLeadId++,
    name: name.trim(),
    email: email.trim(),
    company: company.trim(),
    source: source || "Manual",
    status: "New",
    score: 50,
  };

  leads.push(lead);

  res.status(201).json({
    success: true,
    message: "Lead created successfully",
    data: lead,
  });
});

// Update lead status
app.patch("/api/leads/:id", (req, res) => {
  const lead = leads.find((item) => item.id === Number(req.params.id));

  if (!lead) {
    return res.status(404).json({
      success: false,
      message: "Lead not found",
    });
  }

  const allowedFields = ["name", "email", "company", "status", "source", "score"];

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      lead[field] = req.body[field];
    }
  }

  res.json({
    success: true,
    message: "Lead updated successfully",
    data: lead,
  });
});

// Delete a lead
app.delete("/api/leads/:id", (req, res) => {
  const index = leads.findIndex(
    (item) => item.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Lead not found",
    });
  }

  leads.splice(index, 1);

  res.json({
    success: true,
    message: "Lead deleted successfully",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`ClientSphere API running at http://localhost:${PORT}`);
});
