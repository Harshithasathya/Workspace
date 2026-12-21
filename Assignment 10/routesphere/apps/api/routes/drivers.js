
const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET all drivers
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.drivers.length,
    drivers: store.drivers
  });
});

// GET driver by ID
router.get("/:id", (req, res) => {
  const driver = store.drivers.find(
    (item) => item.id === req.params.id
  );

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: "Driver not found"
    });
  }

  res.json({ success: true, driver });
});

// ADD a new driver
router.post("/", (req, res) => {
  const { name, phone, licenseNumber } = req.body;

  if (!name || !phone || !licenseNumber) {
    return res.status(400).json({
      success: false,
      message: "Name, phone and license number are required"
    });
  }

  const cleanPhone = String(phone).trim();
  const cleanLicense = String(licenseNumber).trim();

  if (!/^\d{10}$/.test(cleanPhone)) {
    return res.status(400).json({
      success: false,
      message: "Phone number must contain exactly 10 digits"
    });
  }

  const duplicate = store.drivers.some(
    (driver) =>
      driver.phone === cleanPhone ||
      driver.licenseNumber.toLowerCase() === cleanLicense.toLowerCase()
  );

  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: "Phone number or license number already exists"
    });
  }

  const driver = {
    id: `DRV-${Date.now()}`,
    name: String(name).trim(),
    phone: cleanPhone,
    licenseNumber: cleanLicense,
    status: "Available"
  };

  store.drivers.push(driver);

  res.status(201).json({
    success: true,
    message: "Driver added successfully",
    driver
  });
});

// UPDATE driver
router.put("/:id", (req, res) => {
  const driver = store.drivers.find(
    (item) => item.id === req.params.id
  );

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: "Driver not found"
    });
  }

  const { name, phone, licenseNumber, status } = req.body;

  if (phone !== undefined && !/^\d{10}$/.test(String(phone).trim())) {
    return res.status(400).json({
      success: false,
      message: "Phone number must contain exactly 10 digits"
    });
  }

  if (status !== undefined &&
      !["Available", "On Duty", "On Leave"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid driver status"
    });
  }

  const newPhone = phone === undefined
    ? driver.phone
    : String(phone).trim();

  const newLicense = licenseNumber === undefined
    ? driver.licenseNumber
    : String(licenseNumber).trim();

  const duplicate = store.drivers.some(
    (item) =>
      item.id !== driver.id &&
      (item.phone === newPhone ||
       item.licenseNumber.toLowerCase() === newLicense.toLowerCase())
  );

  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: "Phone number or license number already exists"
    });
  }

  if (name !== undefined) driver.name = String(name).trim();
  driver.phone = newPhone;
  driver.licenseNumber = newLicense;

  if (status !== undefined) driver.status = status;

  res.json({
    success: true,
    message: "Driver updated successfully",
    driver
  });
});

// DELETE driver
router.delete("/:id", (req, res) => {
  const index = store.drivers.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Driver not found"
    });
  }

  const deletedDriver = store.drivers.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Driver deleted successfully",
    driver: deletedDriver
  });
});

module.exports = router;
