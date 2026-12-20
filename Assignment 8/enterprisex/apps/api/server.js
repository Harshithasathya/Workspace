
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to EnterpriseX ERP API",
    status: "Running",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EnterpriseX backend is healthy",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/modules", (req, res) => {
  res.json({
    success: true,
    modules: [
      "Finance",
      "Vendors",
      "Procurement",
      "Inventory",
      "Sales",
      "Invoices",
      "Payments",
      "Approvals",
      "Reporting"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`EnterpriseX API running at http://localhost:${PORT}`);
});
