
const express = require("express");
const crypto = require("crypto");
const router = express.Router();
const pool = require("../config/database");
const { authenticateToken } = require("../middleware/authMiddleware");

router.use(authenticateToken);

// Start a playback session
router.post("/start", async (req, res) => {
  const client = await pool.connect();

  try {
    const { content_id, device_id } = req.body;

    if (
      !Number.isInteger(Number(content_id)) ||
      Number(content_id) < 1 ||
      typeof device_id !== "string" ||
      device_id.trim().length < 2 ||
      device_id.trim().length > 150
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid content ID and device ID are required",
      });
    }

    await client.query("BEGIN");

    // Check published content
    const content = await client.query(
      `SELECT id, title
       FROM content
       WHERE id = $1 AND status = 'published'`,
      [content_id]
    );

    if (content.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({
        success: false,
        message: "Published content not found",
      });
    }

    // Lock the user's active entitlement rows
    const entitlement = await client.query(
      `SELECT id, plan_name, max_devices
       FROM entitlements
       WHERE user_id = $1
         AND active = TRUE
         AND valid_from <= NOW()
         AND valid_until > NOW()
       ORDER BY valid_until DESC
       LIMIT 1
       FOR UPDATE`,
      [req.user.id]
    );

    if (entitlement.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(403).json({
        success: false,
        message: "An active subscription is required for playback",
      });
    }

    const maxDevices = entitlement.rows[0].max_devices;

    // Remove expired sessions
    await client.query(
      `UPDATE playback_sessions
       SET ended_at = NOW()
       WHERE user_id = $1
         AND ended_at IS NULL
         AND expires_at <= NOW()`,
      [req.user.id]
    );

    // Reuse an existing session for the same device
    const existingSession = await client.query(
      `SELECT id
       FROM playback_sessions
       WHERE user_id = $1
         AND device_id = $2
         AND ended_at IS NULL
         AND expires_at > NOW()
       LIMIT 1`,
      [req.user.id, device_id.trim()]
    );

    if (existingSession.rows.length === 0) {
      const activeSessions = await client.query(
        `SELECT COUNT(DISTINCT device_id)::int AS count
         FROM playback_sessions
         WHERE user_id = $1
           AND ended_at IS NULL
           AND expires_at > NOW()`,
        [req.user.id]
      );

      if (activeSessions.rows[0].count >= maxDevices) {
        await client.query("ROLLBACK");
        return res.status(403).json({
          success: false,
          message: `Device limit reached. Your plan allows ${maxDevices} active devices.`,
        });
      }
    }

    const sessionToken = crypto.randomBytes(32).toString("hex");

    const result = await client.query(
      `INSERT INTO playback_sessions
       (user_id, content_id, device_id, session_token, started_at, expires_at)
       VALUES ($1, $2, $3, $4, NOW(), NOW() + INTERVAL '2 hours')
       RETURNING id, content_id, device_id, started_at, expires_at`,
      [
        req.user.id,
        content_id,
        device_id.trim(),
        sessionToken,
      ]
    );

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Playback session started",
      data: {
        ...result.rows[0],
        content_title: content.rows[0].title,
        session_token: sessionToken,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    console.error("Playback start error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to start playback session",
    });
  } finally {
    client.release();
  }
});

// List active playback sessions
router.get("/active", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, content_id, device_id, started_at, expires_at
       FROM playback_sessions
       WHERE user_id = $1
         AND ended_at IS NULL
         AND expires_at > NOW()
       ORDER BY started_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Active sessions error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve active sessions",
    });
  }
});

// End a playback session belonging to the logged-in user
router.patch("/:id/end", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid session ID",
      });
    }

    const result = await pool.query(
      `UPDATE playback_sessions
       SET ended_at = NOW()
       WHERE id = $1
         AND user_id = $2
         AND ended_at IS NULL
       RETURNING id, ended_at`,
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Active playback session not found",
      });
    }

    res.json({
      success: true,
      message: "Playback session ended",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("End playback error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to end playback session",
    });
  }
});

module.exports = router;
