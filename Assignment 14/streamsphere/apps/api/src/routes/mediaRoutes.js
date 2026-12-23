
const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const pool = require("../config/database");

const {
  authenticateToken,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

const uploadDirectory = path.join(__dirname, "../../uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  },
});

const allowedTypes = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Only MP4, WebM and MOV video files are allowed")
      );
    }

    callback(null, true);
  },
});

// Upload a media asset
router.post(
  "/upload",
  authenticateToken,
  authorizeRoles("admin", "media_ops"),
  upload.single("video"),
  async (req, res) => {
    let savedFilePath;

    try {
      const { content_id } = req.body;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a video file",
        });
      }

      savedFilePath = req.file.path;

      if (!/^\d+$/.test(String(content_id || ""))) {
        fs.unlinkSync(savedFilePath);

        return res.status(400).json({
          success: false,
          message: "Valid content ID is required",
        });
      }

      const content = await pool.query(
        "SELECT id FROM content WHERE id = $1",
        [content_id]
      );

      if (content.rows.length === 0) {
        fs.unlinkSync(savedFilePath);

        return res.status(404).json({
          success: false,
          message: "Content not found",
        });
      }

      const result = await pool.query(
        `INSERT INTO media_assets
         (content_id, asset_type, storage_key, mime_type, file_size, processing_status)
         VALUES ($1, 'video', $2, $3, $4, 'uploaded')
         RETURNING *`,
        [
          content_id,
          req.file.filename,
          req.file.mimetype,
          req.file.size,
        ]
      );

      res.status(201).json({
        success: true,
        message: "Media uploaded successfully",
        data: result.rows[0],
      });
    } catch (error) {
      if (savedFilePath && fs.existsSync(savedFilePath)) {
        fs.unlinkSync(savedFilePath);
      }

      console.error("Media upload error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to upload media",
      });
    }
  }
);

// List media assets
router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin", "media_ops", "editor"),
  async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT ma.*, c.title AS content_title
         FROM media_assets ma
         JOIN content c ON c.id = ma.content_id
         ORDER BY ma.created_at DESC`
      );

      res.json({
        success: true,
        count: result.rows.length,
        data: result.rows,
      });
    } catch (error) {
      console.error("Media listing error:", error.message);

      res.status(500).json({
        success: false,
        message: "Unable to retrieve media assets",
      });
    }
  }
);

module.exports = router;
