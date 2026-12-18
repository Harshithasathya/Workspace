
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

// Welcome route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to EduSphere API",
    status: "Running",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EduSphere API is healthy",
  });
});

// Sample courses (temporary in-memory data)
const courses = [
  {
    id: 1,
    title: "Python Programming for Beginners",
    instructor: "John Smith",
    category: "Programming",
    level: "Beginner",
    duration: "6 Weeks",
    price: 999,
  },
  {
    id: 2,
    title: "Artificial Intelligence Fundamentals",
    instructor: "Sarah Wilson",
    category: "Artificial Intelligence",
    level: "Intermediate",
    duration: "8 Weeks",
    price: 1499,
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    instructor: "David Brown",
    category: "Web Development",
    level: "Advanced",
    duration: "10 Weeks",
    price: 1999,
  },
];

// Get all courses
app.get("/api/courses", (req, res) => {
  res.json({
    success: true,
    count: courses.length,
    data: courses,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`EduSphere API running at http://localhost:${PORT}`);
});
