

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const { rateLimit } = require("express-rate-limit");

const {
  authenticateToken,
  authorizeRoles,
} = require("./src/middleware/authMiddleware");

const contentRoutes = require("./src/routes/contentRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const authRoutes = require("./src/routes/authRoutes");
const subscriptionRoutes = require("./src/routes/subscriptionRoutes");
const playlistRoutes = require("./src/routes/playlistRoutes");
const watchRoutes = require("./src/routes/watchRoutes");
const playbackRoutes = require("./src/routes/playbackRoutes");
const mediaRoutes = require("./src/routes/mediaRoutes");
const processingRoutes = require("./src/routes/processingRoutes");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3012",
      "http://192.168.1.34:3000",
    ],
    credentials: true,
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  })
);

// Health check
app.get("/api/v1/health", (req, res) => {
  res.json({
    success: true,
    message: "StreamSphere API is running",
    timestamp: new Date().toISOString(),
  });
});

// API information
app.get("/api/v1", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to StreamSphere API",
    version: "1.0.0",
  });
});

// Application routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/content", contentRoutes);
app.use("/api/v1/subscriptions", subscriptionRoutes);
app.use("/api/v1/playlists", playlistRoutes);
app.use("/api/v1/watch", watchRoutes);
app.use("/api/v1/playback", playbackRoutes);
app.use("/api/v1/media", mediaRoutes);
app.use("/api/v1/processing", processingRoutes);

// Admin and editor routes
app.use(
  "/api/v1/admin",
  authenticateToken,
  authorizeRoles("admin", "editor"),
  adminRoutes
);

// User profile
app.get("/api/v1/profile", authenticateToken, (req, res) => {
  res.json({
    success: true,
    message: "Authenticated user profile",
    user: req.user,
  });
});

// Not found handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

const PORT = process.env.PORT || 5014;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`StreamSphere API running on port ${PORT}`);
  });
}

module.exports = app;
