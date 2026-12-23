
const express = require("express");
const router = express.Router();
const pool = require("../config/database");
const { authenticateToken } = require("../middleware/authMiddleware");

// All playlist operations require login
router.use(authenticateToken);

// Get user's playlists
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.id, p.name, p.created_at,
              COUNT(pi.id)::INTEGER AS item_count
       FROM playlists p
       LEFT JOIN playlist_items pi ON pi.playlist_id = p.id
       WHERE p.user_id = $1
       GROUP BY p.id
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Playlist error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve playlists",
    });
  }
});

// Create a playlist
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim() || name.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Playlist name is required and must be under 150 characters",
      });
    }

    const result = await pool.query(
      `INSERT INTO playlists (user_id, name)
       VALUES ($1, $2)
       RETURNING *`,
      [req.user.id, name.trim()]
    );

    res.status(201).json({
      success: true,
      message: "Playlist created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Create playlist error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to create playlist",
    });
  }
});

// Get playlist items
router.get("/:id/items", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid playlist ID",
      });
    }

    const result = await pool.query(
      `SELECT c.*, pi.added_at
       FROM playlist_items pi
       JOIN playlists p ON p.id = pi.playlist_id
       JOIN content c ON c.id = pi.content_id
       WHERE p.id = $1 AND p.user_id = $2
       ORDER BY pi.added_at DESC`,
      [id, req.user.id]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Playlist items error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve playlist items",
    });
  }
});

// Add published content to a playlist
router.post("/:id/items", async (req, res) => {
  try {
    const { id } = req.params;
    const { content_id } = req.body;

    if (!/^\d+$/.test(id) || !Number.isInteger(Number(content_id)) || Number(content_id) < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid playlist ID and content ID are required",
      });
    }

    const playlist = await pool.query(
      "SELECT id FROM playlists WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (playlist.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    const content = await pool.query(
      "SELECT id FROM content WHERE id = $1 AND status = 'published'",
      [content_id]
    );

    if (content.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Published content not found",
      });
    }

    const result = await pool.query(
      `INSERT INTO playlist_items (playlist_id, content_id)
       VALUES ($1, $2)
       ON CONFLICT (playlist_id, content_id) DO NOTHING
       RETURNING *`,
      [id, content_id]
    );

    res.status(result.rowCount ? 201 : 200).json({
      success: true,
      message: result.rowCount
        ? "Content added to playlist"
        : "Content is already in this playlist",
      data: result.rows[0] || null,
    });
  } catch (error) {
    console.error("Add playlist item error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to add content",
    });
  }
});

// Delete a playlist
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid playlist ID",
      });
    }

    const result = await pool.query(
      "DELETE FROM playlists WHERE id = $1 AND user_id = $2 RETURNING id",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Playlist not found",
      });
    }

    res.json({
      success: true,
      message: "Playlist deleted successfully",
    });
  } catch (error) {
    console.error("Delete playlist error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to delete playlist",
    });
  }
});

module.exports = router;
