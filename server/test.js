const axios = require("axios");

async function testPrediction() {
  try {
    const response = await axios.post("http://127.0.0.1:8000/predict", {
      image_urls: [
        "https://res.cloudinary.com/dbx9kzagw/image/upload/v1762036586/biolens-uploads/kfswgopda5qfvqzxijxi.jpg",
        "https://res.cloudinary.com/dbx9kzagw/image/upload/v1762036586/biolens-uploads/bnsj9kh572hxtiw6wjbt.jpg",
        "https://res.cloudinary.com/dbx9kzagw/image/upload/v1762036586/biolens-uploads/kifkovqiwaq81nosrbxe.jpg",
        "https://res.cloudinary.com/dbx9kzagw/image/upload/v1762007341/biolens-uploads/vuicz40e4eqyfg1hsoq9.jpg"
      ],
    });

    console.log("✅ Model response:");
    console.log(response.data);
  } catch (error) {
    console.error("❌ Error testing API:", error.message);
  }
}

testPrediction();
