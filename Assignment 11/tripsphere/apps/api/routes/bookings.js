const express = require("express");
const router = express.Router();
const store = require("../data/store");

// Get all bookings
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: store.bookings.length,
    bookings: store.bookings
  });
});

// Create a booking
router.post("/", (req, res) => {
  const { hotelId, guestName, email, checkIn, checkOut, guests } = req.body;

  if (!hotelId || !guestName || !email || !checkIn || !checkOut || !guests) {
    return res.status(400).json({
      success: false,
      message: "Please provide all booking details"
    });
  }

  const hotel = store.hotels.find(h => h.id === hotelId);

  if (!hotel) {
    return res.status(404).json({
      success: false,
      message: "Hotel not found"
    });
  }

  if (hotel.availableRooms <= 0) {
    return res.status(400).json({
      success: false,
      message: "No rooms available"
    });
  }

  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime()) ||
    endDate <= startDate ||
    startDate < new Date(new Date().toDateString())
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid future check-in and check-out dates"
    });
  }

  if (!Number.isInteger(Number(guests)) || Number(guests) < 1) {
    return res.status(400).json({
      success: false,
      message: "Guest count must be at least 1"
    });
  }

  const booking = {
    id: "BKG-" + Date.now(),
    hotelId,
    hotelName: hotel.name,
    guestName,
    email,
    checkIn,
    checkOut,
    guests: Number(guests),
    totalPrice: hotel.price,
    status: "Confirmed",
    createdAt: new Date().toISOString()
  };

  hotel.availableRooms--;
  store.bookings.push(booking);

  res.status(201).json({
    success: true,
    message: "Booking created successfully",
    booking
  });
});

// Cancel a booking
router.patch("/:id/cancel", (req, res) => {
  const booking = store.bookings.find(b => b.id === req.params.id);

  if (!booking) {
    return res.status(404).json({
      success: false,
      message: "Booking not found"
    });
  }

  if (booking.status === "Cancelled") {
    return res.status(400).json({
      success: false,
      message: "Booking is already cancelled"
    });
  }

  booking.status = "Cancelled";

  const hotel = store.hotels.find(h => h.id === booking.hotelId);
  if (hotel) hotel.availableRooms++;

  res.json({
    success: true,
    message: "Booking cancelled successfully",
    booking
  });
});

module.exports = router;