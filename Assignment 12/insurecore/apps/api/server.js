
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5008;

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "Health Insurance", category: "Health", coverage: 500000, premium: 8500, description: "Medical and hospitalization coverage." },
  { id: 2, name: "Life Insurance", category: "Life", coverage: 1000000, premium: 12000, description: "Financial protection for your family." },
  { id: 3, name: "Vehicle Insurance", category: "Vehicle", coverage: 300000, premium: 6500, description: "Protection against vehicle-related risks." },
  { id: 4, name: "Travel Insurance", category: "Travel", coverage: 200000, premium: 2500, description: "Coverage for unexpected travel incidents." }
];

let quotes = [
  { id: 1, customer: "Rahul Sharma", product: "Health Insurance", coverage: 500000, premium: 8500, status: "Pending" }
];

let policies = [
  { id: 1, customer: "Priya Kumar", product: "Life Insurance", policyNumber: "INS-2026-001", coverage: 1000000, premium: 12000, status: "Active" },
  { id: 2, customer: "Arun Kumar", product: "Vehicle Insurance", policyNumber: "INS-2026-002", coverage: 300000, premium: 6500, status: "Active" }
];

let claims = [
  { id: 1, customer: "Priya Kumar", policyNumber: "INS-2026-001", claimType: "Medical", amount: 25000, description: "Hospitalization expenses", status: "Under Review" },
  { id: 2, customer: "Arun Kumar", policyNumber: "INS-2026-002", claimType: "Vehicle Damage", amount: 15000, description: "Accidental vehicle damage", status: "Approved" }
];

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "InsureCore API is running" });
});

app.get("/api/dashboard", (req, res) => {
  res.json({
    totalProducts: products.length,
    totalQuotes: quotes.length,
    totalPolicies: policies.length,
    totalClaims: claims.length,
    pendingClaims: claims.filter(c => c.status === "Under Review").length,
    activePolicies: policies.filter(p => p.status === "Active").length
  });
});

app.get("/api/products", (req, res) => res.json(products));

app.get("/api/quotes", (req, res) => res.json(quotes));

app.post("/api/quotes", (req, res) => {
  const { customer, product, coverage, premium } = req.body;

  if (!customer || !product || !coverage || !premium) {
    return res.status(400).json({ message: "Please provide all quote details." });
  }

  const quote = {
    id: Date.now(),
    customer,
    product,
    coverage: Number(coverage),
    premium: Number(premium),
    status: "Pending"
  };

  quotes.push(quote);
  res.status(201).json({ message: "Quote created successfully", quote });
});

app.get("/api/policies", (req, res) => res.json(policies));

app.post("/api/policies", (req, res) => {
  const { customer, product, coverage, premium } = req.body;

  if (!customer || !product || !coverage || !premium) {
    return res.status(400).json({ message: "Please provide all policy details." });
  }

  const policy = {
    id: Date.now(),
    customer,
    product,
    policyNumber: `INS-${Date.now()}`,
    coverage: Number(coverage),
    premium: Number(premium),
    status: "Active"
  };

  policies.push(policy);
  res.status(201).json({ message: "Policy created successfully", policy });
});

app.get("/api/claims", (req, res) => res.json(claims));

app.post("/api/claims", (req, res) => {
  const { customer, policyNumber, claimType, amount, description } = req.body;

  if (!customer || !policyNumber || !claimType || !amount || !description) {
    return res.status(400).json({ message: "Please provide all claim details." });
  }

  const policyExists = policies.some(p => p.policyNumber === policyNumber);

  if (!policyExists) {
    return res.status(404).json({ message: "Policy not found." });
  }

  const claim = {
    id: Date.now(),
    customer,
    policyNumber,
    claimType,
    amount: Number(amount),
    description,
    status: "Under Review"
  };

  claims.push(claim);
  res.status(201).json({ message: "Claim submitted successfully", claim });
});

app.patch("/api/claims/:id/status", (req, res) => {
  const { status } = req.body;
  const allowedStatuses = ["Under Review", "Approved", "Rejected", "Settled"];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid claim status." });
  }

  const claim = claims.find(c => c.id === Number(req.params.id));

  if (!claim) {
    return res.status(404).json({ message: "Claim not found." });
  }

  claim.status = status;
  res.json({ message: "Claim status updated successfully", claim });
});

app.use((req, res) => {
  res.status(404).json({ message: "API route not found." });
});

app.listen(PORT, () => {
  console.log(`InsureCore API running at http://localhost:${PORT}`);
});
