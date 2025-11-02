from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from ultralytics import YOLO
import requests
import numpy as np
from io import BytesIO
from PIL import Image
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="BioLens WBC Detection API")

# Path to the trained YOLO model
MODEL_PATH = r"C:\Users\ADMIN\Downloads\biolens\biolens\python-model\my_model.pt"
model = YOLO(MODEL_PATH)  # Load the YOLO model
print("Model loaded successfully with classes:", model.names)

# CORS configuration for the frontend
origins = [
    "http://localhost:5173",  # Frontend URL
    "http://127.0.0.1:5173",  # If you're testing locally
]

# Add CORSMiddleware to your app
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Allow your frontend URL
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

# Define the data model for incoming image URLs
class ImageURLs(BaseModel):
    image_urls: list[str]  # List of image URLs to process

@app.get("/")
def home():
    return {"message": "BioLens WBC Model API is running successfully!"}

@app.post("/predict")
def predict(data: ImageURLs):
    # Initialize a dictionary to count detected class instances
    total_counts = {cls_name: 0 for cls_name in model.names.values()}

    # Process each image URL
    for url in data.image_urls:
        try:
            # Fetch the image from the URL
            response = requests.get(url, timeout=10)
            response.raise_for_status()  # Raise an error if the request fails
            img = Image.open(BytesIO(response.content)).convert("RGB")  # Convert to RGB
            img_np = np.array(img)  # Convert image to NumPy array

            # Perform inference using the YOLO model
            results = model.predict(img_np, imgsz=832, conf=0.25, verbose=False)

            # Count detected classes from the results
            for box in results[0].boxes:
                cls_id = int(box.cls)
                cls_name = model.names[cls_id]
                total_counts[cls_name] += 1

        except requests.exceptions.RequestException as e:
            # Handle errors related to the HTTP request (e.g., timeout or invalid URL)
            print(f"⚠️ Error downloading image from {url}: {e}")
        except Exception as e:
            # General error handling for unexpected issues
            print(f"⚠️ Error processing image from {url}: {e}")

    # Check if any detections were made
    if all(count == 0 for count in total_counts.values()):
        raise HTTPException(status_code=400, detail="No objects detected in the images.")

    # Return the response containing the overall class counts
    return {
        "status": "success",
        "total_images_processed": len(data.image_urls),
        "overall_class_counts": total_counts
    }
