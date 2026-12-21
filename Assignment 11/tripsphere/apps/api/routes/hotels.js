const express = require("express");
const router = express.Router();
const store = require("../data/store");

// Get all hotels and search by location
router.get("/", (req, res) => {
  const { location } = req.query;

  let hotels = store.hotels;

  if (location) {
    hotels = hotels.filter(hotel =>
      hotel.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  res.json({
    success: true,
    count: hotels.length,
    hotels
  });
});

// Get hotel by ID
router.get("/:id", (req, res) => {
  const hotel = store.hotels.find(h => h.id === req.params.id);

  if (!hotel) {
    return res.status(404).json({
      success: false,
      message: "Hotel not found"
    });
  }

  res.json({
    success: true,
    hotel
  });
});

module.exports = router;