
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5013;

app.use(cors());
app.use(express.json());

// Sample property data
let properties = [
  {
    id: 1,
    title: "Modern 2 BHK Apartment",
    location: "Chennai",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    rent: 18000,
    status: "Available",
    owner: "Rahul Sharma",
    description: "Spacious apartment with parking and security."
  },
  {
    id: 2,
    title: "Independent Family House",
    location: "Bangalore",
    type: "House",
    bedrooms: 3,
    bathrooms: 2,
    area: 1600,
    rent: 25000,
    status: "Available",
    owner: "Priya Kumar",
    description: "Family-friendly house near schools and shops."
  },
  {
    id: 3,
    title: "Premium Studio Apartment",
    location: "Coimbatore",
    type: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    rent: 10000,
    status: "Rented",
    owner: "Arun Kumar",
    description: "Furnished studio apartment."
  }
];

let inquiries = [];
let visits = [];
let applications = [];
let leases = [];
let maintenanceRequests = [];
let payments = [];

let nextPropertyId = 4;
let nextId = 1;

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "PropertySphere API is running" });
});

// Dashboard
app.get("/api/dashboard", (req, res) => {
  res.json({
    totalProperties: properties.length,
    availableProperties: properties.filter(p => p.status === "Available").length,
    rentedProperties: properties.filter(p => p.status === "Rented").length,
    totalInquiries: inquiries.length,
    totalApplications: applications.length,
    activeLeases: leases.filter(l => l.status === "Active").length,
    pendingMaintenance: maintenanceRequests.filter(m => m.status === "Pending").length,
    totalPayments: payments.length
  });
});

// Get all properties and search
app.get("/api/properties", (req, res) => {
  const { location, type, status } = req.query;

  let result = [...properties];

  if (location) {
    result = result.filter(p =>
      p.location.toLowerCase().includes(String(location).toLowerCase())
    );
  }

  if (type) {
    result = result.filter(p =>
      p.type.toLowerCase() === String(type).toLowerCase()
    );
  }

  if (status) {
    result = result.filter(p =>
      p.status.toLowerCase() === String(status).toLowerCase()
    );
  }

  res.json(result);
});

// Get property by ID
app.get("/api/properties/:id", (req, res) => {
  const property = properties.find(p => p.id === Number(req.params.id));

  if (!property) {
    return res.status(404).json({ message: "Property not found" });
  }

  res.json(property);
});

// Add property
app.post("/api/properties", (req, res) => {
  const { title, location, type, bedrooms, bathrooms, area, rent, owner, description } = req.body;

  if (!title || !location || !type || !owner ||
      Number(rent) <= 0 || Number(area) <= 0 ||
      !Number.isFinite(Number(rent)) || !Number.isFinite(Number(area))) {
    return res.status(400).json({ message: "Please provide valid property details" });
  }

  const property = {
    id: nextPropertyId++,
    title,
    location,
    type,
    bedrooms: Number(bedrooms) || 0,
    bathrooms: Number(bathrooms) || 0,
    area: Number(area),
    rent: Number(rent),
    status: "Available",
    owner,
    description: description || ""
  };

  properties.push(property);
  res.status(201).json(property);
});

// Inquiries
app.get("/api/inquiries", (req, res) => res.json(inquiries));

app.post("/api/inquiries", (req, res) => {
  const { propertyId, name, email, message } = req.body;

  if (!propertyId || !name || !email) {
    return res.status(400).json({ message: "Property, name and email are required" });
  }

  if (!properties.some(p => p.id === Number(propertyId))) {
    return res.status(404).json({ message: "Property not found" });
  }

  const inquiry = {
    id: nextId++,
    propertyId: Number(propertyId),
    name,
    email,
    message: message || "",
    status: "New"
  };

  inquiries.push(inquiry);
  res.status(201).json(inquiry);
});

// Site visits
app.get("/api/visits", (req, res) => res.json(visits));

app.post("/api/visits", (req, res) => {
  const { propertyId, name, date } = req.body;

  if (!propertyId || !name || !date) {
    return res.status(400).json({ message: "Property, name and visit date are required" });
  }

  if (!properties.some(p => p.id === Number(propertyId))) {
    return res.status(404).json({ message: "Property not found" });
  }

  const visit = {
    id: nextId++,
    propertyId: Number(propertyId),
    name,
    date,
    status: "Scheduled"
  };

  visits.push(visit);
  res.status(201).json(visit);
});

// Rental applications
app.get("/api/applications", (req, res) => res.json(applications));

app.post("/api/applications", (req, res) => {
  const { propertyId, applicantName, email, monthlyIncome } = req.body;

  if (!propertyId || !applicantName || !email || Number(monthlyIncome) <= 0) {
    return res.status(400).json({ message: "Please provide valid application details" });
  }

  if (!properties.some(p => p.id === Number(propertyId))) {
    return res.status(404).json({ message: "Property not found" });
  }

  const application = {
    id: nextId++,
    propertyId: Number(propertyId),
    applicantName,
    email,
    monthlyIncome: Number(monthlyIncome),
    status: "Pending"
  };

  applications.push(application);
  res.status(201).json(application);
});

// Leases
app.get("/api/leases", (req, res) => res.json(leases));

app.post("/api/leases", (req, res) => {
  const { propertyId, tenantName, startDate, endDate, monthlyRent } = req.body;

  if (!propertyId || !tenantName || !startDate || !endDate || Number(monthlyRent) <= 0) {
    return res.status(400).json({ message: "Please provide valid lease details" });
  }

  if (!properties.some(p => p.id === Number(propertyId))) {
    return res.status(404).json({ message: "Property not found" });
  }

  const lease = {
    id: nextId++,
    propertyId: Number(propertyId),
    tenantName,
    startDate,
    endDate,
    monthlyRent: Number(monthlyRent),
    status: "Active"
  };

  leases.push(lease);
  res.status(201).json(lease);
});

// Rent and deposit payments
app.get("/api/payments", (req, res) => res.json(payments));

app.post("/api/payments", (req, res) => {
  const { leaseId, tenantName, amount, paymentType } = req.body;

  if (!leaseId || !tenantName || Number(amount) <= 0 || !paymentType) {
    return res.status(400).json({ message: "Please provide valid payment details" });
  }

  if (!leases.some(l => l.id === Number(leaseId))) {
    return res.status(404).json({ message: "Lease not found" });
  }

  const payment = {
    id: nextId++,
    leaseId: Number(leaseId),
    tenantName,
    amount: Number(amount),
    paymentType,
    status: "Recorded",
    date: new Date().toISOString()
  };

  payments.push(payment);
  res.status(201).json(payment);
});

// Maintenance requests
app.get("/api/maintenance", (req, res) => res.json(maintenanceRequests));

app.post("/api/maintenance", (req, res) => {
  const { propertyId, tenantName, issue, description } = req.body;

  if (!propertyId || !tenantName || !issue) {
    return res.status(400).json({ message: "Property, tenant and issue are required" });
  }

  if (!properties.some(p => p.id === Number(propertyId))) {
    return res.status(404).json({ message: "Property not found" });
  }

  const request = {
    id: nextId++,
    propertyId: Number(propertyId),
    tenantName,
    issue,
    description: description || "",
    status: "Pending"
  };

  maintenanceRequests.push(request);
  res.status(201).json(request);
});

// Update maintenance status
app.patch("/api/maintenance/:id/status", (req, res) => {
  const request = maintenanceRequests.find(m => m.id === Number(req.params.id));

  if (!request) {
    return res.status(404).json({ message: "Maintenance request not found" });
  }

  const allowedStatuses = ["Pending", "In Progress", "Completed"];
  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({ message: "Invalid maintenance status" });
  }

  request.status = req.body.status;
  res.json(request);
});

// Start server
app.listen(PORT, () => {
  console.log(`PropertySphere API running on http://localhost:${PORT}`);
});
