const express = require("express");
const router = express.Router();
const pool = require("../config/database");

// GET all published content
router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = `
      SELECT *
      FROM content
      WHERE status = 'published'
    `;

    const values = [];

    if (category) {
      values.push(category);
      query += ` AND category = $${values.length}`;
    }

    if (search) {
      values.push(`%${search}%`);
      query += ` AND (title ILIKE $${values.length} OR description ILIKE $${values.length})`;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, values);

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Catalog error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve content",
    });
  }
});

// GET content by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid content ID",
      });
    }

    const result = await pool.query(
      "SELECT * FROM content WHERE id = $1 AND status = 'published'",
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
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Content detail error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve content details",
    });
  }
});

module.exports = router;