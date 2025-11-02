const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { uploadOnCloudinary } = require("../utils/cloudinary"); // adjust path as needed

const router = express.Router();
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.array("images"), async (req, res) => {
  try {
    const urls = [];
    for (const file of req.files) {
      const uploaded = await uploadOnCloudinary(file.path);
      if (uploaded) urls.push(uploaded);
    }
    res.json({ imageUrls: urls });  // returns url 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;