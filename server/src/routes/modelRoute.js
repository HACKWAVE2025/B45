// routes/modelRoute.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const { uploadOnCloudinary } = require("../utils/cloudinary"); // your file path
const fs = require("fs");

const router = express.Router();

// Configure Multer to temporarily store files
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Handle multiple image uploads (up to 5)
router.post("/analyze", upload.array("images", 5), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No images provided" });
    }

    console.log("Received files:", req.files.length);

    // Upload all images to Cloudinary
    const uploadedImages = await Promise.all(
      req.files.map(async (file) => {
        const result = await uploadOnCloudinary(file.path);
        return result ? result.secure_url : null;
      })
    );

    // Filter out any failed uploads
    const successfulUploads = uploadedImages.filter((url) => url !== null);

    console.log("Successfully uploaded:", successfulUploads.length, "images");

    // TODO: send uploadedImages URLs to your ML model for analysis
    // Example response for now:
    return res.json({
      message: "Images uploaded and analyzed successfully",
      uploadedImages: successfulUploads,
      analysis: {
        wbcCount: Math.floor(Math.random() * 3000) + 6000, // Random between 6000-9000
        confidence: Math.floor(Math.random() * 20) + 80, // Random between 80-100
      },
    });
  } catch (error) {
    console.error("Error in analyze route:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});

module.exports = router;
