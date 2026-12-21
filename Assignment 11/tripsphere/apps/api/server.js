
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const hotelRoutes = require("./routes/hotels");
const bookingRoutes = require("./routes/bookings");

const app = express();
const PORT = process.env.PORT || 5007;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TripSphere Travel Reservation API is running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "Healthy"
  });
});

app.use("/api/hotels", hotelRoutes);
app.use("/api/bookings", bookingRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

app.listen(PORT, () => {
  console.log(`TripSphere API running at http://localhost:${PORT}`);
});
