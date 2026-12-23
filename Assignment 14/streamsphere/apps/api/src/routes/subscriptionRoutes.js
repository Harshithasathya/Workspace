
const express = require("express");
const router = express.Router();
const pool = require("../config/database");
const { authenticateToken } = require("../middleware/authMiddleware");

// Available subscription plans
const plans = {
  standard: {
    name: "Standard",
    price: 199,
    maxDevices: 2,
  },
  premium: {
    name: "Premium",
    price: 399,
    maxDevices: 4,
  },
};

// Get available plans
router.get("/plans", (req, res) => {
  res.json({
    success: true,
    data: plans,
  });
});

// Get current user's subscription
router.get("/my-subscription", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, plan_name, status, start_date, end_date
       FROM subscriptions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Subscription lookup error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve subscription",
    });
  }
});

// Activate a plan using a local payment sandbox
router.post("/sandbox/activate", authenticateToken, async (req, res) => {
  const { plan } = req.body;
  const selectedPlan = plans[plan];

  if (!selectedPlan) {
    return res.status(400).json({
      success: false,
      message: "Choose a valid subscription plan",
    });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Expire the user's previous active subscription and entitlement
    await client.query(
      `UPDATE subscriptions
       SET status = 'expired'
       WHERE user_id = $1 AND status = 'active'`,
      [req.user.id]
    );

    await client.query(
      `UPDATE entitlements
       SET active = FALSE
       WHERE user_id = $1 AND active = TRUE`,
      [req.user.id]
    );

    // Create a new 30-day subscription
    const subscription = await client.query(
      `INSERT INTO subscriptions
       (user_id, plan_name, status, start_date, end_date)
       VALUES ($1, $2, 'active', NOW(), NOW() + INTERVAL '30 days')
       RETURNING *`,
      [req.user.id, selectedPlan.name]
    );

    // Grant streaming entitlement
    const entitlement = await client.query(
      `INSERT INTO entitlements
       (user_id, plan_name, max_devices, valid_from, valid_until, active)
       VALUES ($1, $2, $3, NOW(), NOW() + INTERVAL '30 days', TRUE)
       RETURNING *`,
      [req.user.id, selectedPlan.name, selectedPlan.maxDevices]
    );

    await client.query("COMMIT");

    res.status(201).json({
      success: true,
      message: "Sandbox subscription activated successfully",
      paymentMode: "MOCK - NO REAL PAYMENT",
      subscription: subscription.rows[0],
      entitlement: entitlement.rows[0],
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Subscription activation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to activate subscription",
    });
  } finally {
    client.release();
  }
});

module.exports = router;
