
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MarketSphere API",
    status: "Running",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MarketSphere API is healthy",
  });
});

// Sample products
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    stock: 25,
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    category: "Electronics",
    price: 3299,
    stock: 15,
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Fashion",
    price: 1899,
    stock: 30,
  },
];

// Get all products
app.get("/api/products", (req, res) => {
  res.json({
    success: true,
    count: products.length,
    data: products,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`MarketSphere API running at http://localhost:${PORT}`);
});
