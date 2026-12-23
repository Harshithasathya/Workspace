
const express = require("express");
const router = express.Router();
const pool = require("../config/database");
const { authenticateToken } = require("../middleware/authMiddleware");

router.use(authenticateToken);

// Get user's watch history
router.get("/history", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT wp.id, wp.progress_seconds, wp.completed,
              wp.updated_at, c.id AS content_id,
              c.title, c.description, c.thumbnail_url,
              c.duration_seconds, c.category
       FROM watch_progress wp
       JOIN content c ON c.id = wp.content_id
       WHERE wp.user_id = $1
       ORDER BY wp.updated_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Watch history error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve watch history",
    });
  }
});

// Save or update playback progress
router.post("/progress", async (req, res) => {
  try {
    const { content_id, progress_seconds } = req.body;

    if (
      !Number.isInteger(Number(content_id)) ||
      Number(content_id) < 1 ||
      !Number.isInteger(progress_seconds) ||
      progress_seconds < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid content ID and non-negative progress are required",
      });
    }

    const content = await pool.query(
      `SELECT id, duration_seconds
       FROM content
       WHERE id = $1 AND status = 'published'`,
      [content_id]
    );

    if (content.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Published content not found",
      });
    }

    const duration = content.rows[0].duration_seconds;

    if (duration && progress_seconds > duration) {
      return res.status(400).json({
        success: false,
        message: "Progress cannot exceed video duration",
      });
    }

    const completed = duration
      ? progress_seconds >= duration
      : false;

    const result = await pool.query(
      `INSERT INTO watch_progress
       (user_id, content_id, progress_seconds, completed, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (user_id, content_id)
       DO UPDATE SET
         progress_seconds = EXCLUDED.progress_seconds,
         completed = EXCLUDED.completed,
         updated_at = NOW()
       RETURNING *`,
      [req.user.id, content_id, progress_seconds, completed]
    );

    res.json({
      success: true,
      message: "Watch progress saved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Watch progress error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to save watch progress",
    });
  }
});

// Get progress for one video
router.get("/progress/:contentId", async (req, res) => {
  try {
    const { contentId } = req.params;

    if (!/^\d+$/.test(contentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID",
      });
    }

    const result = await pool.query(
      `SELECT *
       FROM watch_progress
       WHERE user_id = $1 AND content_id = $2`,
      [req.user.id, contentId]
    );

    res.json({
      success: true,
      data: result.rows[0] || null,
    });
  } catch (error) {
    console.error("Progress lookup error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve playback progress",
    });
  }
});

module.exports = router;
