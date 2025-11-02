require("dotenv").config();
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const axios = require("axios");

// 🧩 Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Cloudinary config:", {
  cloud_name: cloudinary.config().cloud_name,
  api_key: cloudinary.config().api_key,
  api_secret: cloudinary.config().api_secret ? "***configured***" : "NOT SET",
});

// ✅ Validate environment variables
if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.error("❌ Missing Cloudinary configuration. Please check your .env file.");
}

// 🧠 Upload image to Cloudinary
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath || !fs.existsSync(localFilePath)) {
      console.error("❌ Invalid or missing file path:", localFilePath);
      return null;
    }

    console.log("Uploading to Cloudinary:", localFilePath);
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "image",
      access_mode: "public",
      folder: "biolens-uploads",
    });

    console.log("✅ Uploaded:", response.secure_url);

    // Clean up local file
    fs.unlinkSync(localFilePath);
    console.log("🧹 Local file deleted:", localFilePath);

    return response.secure_url;
  } catch (err) {
    console.error("❌ Cloudinary upload error:", err);
    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    return null;
  }
};

// 🧾 Delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (err) {
    console.error("Error deleting file:", err);
    return null;
  }
};

// 🚀 Send Cloudinary image URLs to Python API for WBC analysis
const analyzeImages = async (imageUrls) => {
  try {
    console.log("Sending images to FastAPI for analysis...");
    const response = await axios.post("http://127.0.0.1:8000/predict", {
      image_urls: imageUrls,
    });

    console.log("✅ Analysis result:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (err) {
    console.error("❌ Error analyzing images:", err.message);
  }
};

// 🧩 Example function: Upload → Analyze
const uploadAndAnalyze = async (localFilePaths) => {
  const uploadedUrls = [];

  for (const filePath of localFilePaths) {
    const url = await uploadOnCloudinary(filePath);
    if (url) uploadedUrls.push(url);
  }

  if (uploadedUrls.length > 0) {
    await analyzeImages(uploadedUrls);
  } else {
    console.log("⚠️ No valid images uploaded to analyze.");
  }
};

module.exports = {
  uploadOnCloudinary,
  deleteFromCloudinary,
  analyzeImages,
  uploadAndAnalyze,
};
