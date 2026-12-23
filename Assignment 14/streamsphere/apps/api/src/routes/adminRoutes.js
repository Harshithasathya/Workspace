
const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// Create new content
router.post("/content", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      content_type,
      release_year,
      duration_seconds,
      thumbnail_url,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Content title is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO content
       (title, description, category, content_type,
        release_year, duration_seconds, thumbnail_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        title.trim(),
        description || null,
        category || null,
        content_type || "movie",
        release_year || null,
        duration_seconds || null,
        thumbnail_url || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Content created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Create content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to create content",
    });
  }
});

// Update existing content
router.put("/content/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID",
      });
    }

    const {
      title,
      description,
      category,
      content_type,
      release_year,
      duration_seconds,
      thumbnail_url,
    } = req.body;

    const result = await pool.query(
      `UPDATE content
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           category = COALESCE($3, category),
           content_type = COALESCE($4, content_type),
           release_year = COALESCE($5, release_year),
           duration_seconds = COALESCE($6, duration_seconds),
           thumbnail_url = COALESCE($7, thumbnail_url)
       WHERE id = $8
       RETURNING *`,
      [
        title,
        description,
        category,
        content_type,
        release_year,
        duration_seconds,
        thumbnail_url,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found",
      });
    }

    res.json({
      success: true,
      message: "Content updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Update content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to update content",
    });
  }
});

// Publish content
router.patch("/content/:id/publish", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID",
      });
    }

    const result = await pool.query(
      `UPDATE content
       SET status = 'published'
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found",
      });
    }

    res.json({
      success: true,
      message: "Content published successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Publish content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to publish content",
    });
  }
});

// Delete content
router.delete("/content/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID",
      });
    }

    const result = await pool.query(
      "DELETE FROM content WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Content not found",
      });
    }

    res.json({
      success: true,
      message: "Content deleted successfully",
    });
  } catch (error) {
    console.error("Delete content error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to delete content",
    });
  }
});

module.exports = router;
