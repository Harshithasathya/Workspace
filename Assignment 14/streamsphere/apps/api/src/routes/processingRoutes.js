
const express = require("express");
const router = express.Router();
const pool = require("../config/database");

const {
  authenticateToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(authenticateToken);
router.use(authorizeRoles("admin", "media_ops"));

// Create a processing job
router.post("/jobs", async (req, res) => {
  try {
    const { asset_id, job_type } = req.body;

    const allowedJobTypes = [
      "transcoding",
      "thumbnail",
      "metadata_extraction",
    ];

    if (
      !Number.isInteger(Number(asset_id)) ||
      Number(asset_id) < 1 ||
      !allowedJobTypes.includes(job_type)
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid asset ID and job type are required",
      });
    }

    const asset = await pool.query(
      "SELECT id FROM media_assets WHERE id = $1",
      [asset_id]
    );

    if (asset.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Media asset not found",
      });
    }

    const result = await pool.query(
      `INSERT INTO processing_jobs
       (asset_id, job_type, status)
       VALUES ($1, $2, 'queued')
       RETURNING *`,
      [asset_id, job_type]
    );

    res.status(201).json({
      success: true,
      message: "Processing job created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Job creation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create processing job",
    });
  }
});

// List processing jobs
router.get("/jobs", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT pj.*, ma.storage_key, c.title AS content_title
       FROM processing_jobs pj
       JOIN media_assets ma ON ma.id = pj.asset_id
       JOIN content c ON c.id = ma.content_id
       ORDER BY pj.created_at DESC`
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Job listing error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve processing jobs",
    });
  }
});

// Update job status
router.patch("/jobs/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status, error_message } = req.body;

    const allowedStatuses = ["processing", "completed", "failed"];

    if (!/^\d+$/.test(id) || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID or status",
      });
    }

    const result = await pool.query(
      `UPDATE processing_jobs
       SET status = $1,
           error_message = $2,
           completed_at = CASE
             WHEN $1 IN ('completed', 'failed') THEN NOW()
             ELSE NULL
           END
       WHERE id = $3
       RETURNING *`,
      [status, error_message || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Processing job not found",
      });
    }

    res.json({
      success: true,
      message: "Processing job updated",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Job update error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update processing job",
    });
  }
});

module.exports = router;
