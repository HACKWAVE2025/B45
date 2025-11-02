// app.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const fs = require("fs");
const pool = require("./database/db.js"); 

// Import custom routes
const modelRoute = require("./routes/modelRoute");
const { registerUser, loginUser } = require("./Controllers/auth.controllers.js");
const assistantRoutes = require("./routes/assistant.routes.js");
const patientsRouter = require("./Controllers/patients.js");

// Initialize express app
const app = express();

// Set up CORS
const allowedOrigins = ["http://localhost:5173"];
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer for file uploads
const upload = multer({ dest: "uploads/" });

// File upload to Cloudinary
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath || !fs.existsSync(localFilePath)) {
      console.error("Invalid or missing file path:", localFilePath);
      return null;
    }

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "image",
      access_mode: "public",
      folder: "uploads",
    });

    // Clean up local file
    fs.unlinkSync(localFilePath);

    return response.secure_url;
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    return null;
  }
};

// POST /uploads route for image upload
app.post("/uploads", upload.array("images"), async (req, res) => {
  try {
    const uploadedUrls = [];
    for (const file of req.files) {
      const uploadedUrl = await uploadOnCloudinary(file.path); // upload to Cloudinary
      if (uploadedUrl) {
        uploadedUrls.push(uploadedUrl);
      }
    }
    res.json({ imageUrls: uploadedUrls });  // Return image URLs
  } catch (err) {
    console.error("Error handling upload:", err);
    res.status(500).json({ error: "Error uploading files." });
  }
});

// Routes for user authentication and model prediction
app.use("/api/model", modelRoute);
app.use("/assistant", assistantRoutes);
app.use("/api/patients/save",patientsRouter);
app.post("/register", registerUser);
app.post("/login", loginUser);

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ message: "Server is healthy" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
