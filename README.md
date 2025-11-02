# 🧫 BioLens

*BioLens* is an AI-powered web application that automates the detection and counting of white blood cells (WBCs) from microscopic blood smear images. It helps laboratory assistants and healthcare professionals analyze samples efficiently and accurately, minimizing manual effort and human error.

---

## 💡 Solution Overview

Manual WBC counting is tedious and error-prone, requiring trained experts and significant time.  
*BioLens* solves this problem through automation by:

- Using AI to *detect and classify WBCs* from microscopic images.
- Allowing *multi-image uploads* per patient for batch analysis.
- Generating a *summary* showing WBC counts.
- Providing a *simple, web-based interface* for lab assistants to easily use the system.

---
## 🚀 Features

### 1. AI-Powered WBC Detection
- Built using *YOLOv11*, a high-accuracy object detection model.
- Trained on the *Raabin-WBC dataset*.
- Includes *1,121 manually annotated images* using *VGG Image Annotator (VIA)* for precise labeling.
- Detects five main WBC types: neutrophils, lymphocytes, monocytes, eosinophils, and basophils.

### 2. Multi-Image Upload & Temporary Storage
- Upload multiple images (e.g., 5 or more per patient).
- Images are temporarily stored and analyzed together for final count aggregation.

### 3. Automated Summary Generation
- Generates summary with WBC counts.

### 4. User-Friendly Interface
- Clean dashboard for uploading and viewing results.
- Designed for use by lab assistants, students, and researchers.

---

## 🧠 Model Architecture

| Task | Model Used | Description |
|------|-------------|-------------|
| Detection & Classification | YOLOv11 | Detects and classifies WBCs from blood smear images. |
| Annotation | VGG Image Annotator (VIA) | Used to manually label 1,121 images for model training. |
| Dataset | Raabin-WBC | Public dataset with labeled microscopic WBC images. |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-------------|
| 🧬 AI Model | YOLOv11  |
| 🖥 Backend | FastAPI / Node.js (Express) |
| 🗄 Database | PostgreSql |
|  Storage|Cloudinary |
| 🌐 Frontend | React.js, TailwindCSS |
| 🧰 Tools | VGG Image Annotator (VIA), Raabin-WBC Dataset |

---

## 🧩 Project Workflow

1. *Upload Images* – The user uploads one or more blood smear images.  
2. *AI Analysis* – YOLOv11 detects and classifies each WBC.  
3. *Count Aggregation* – The system counts the number of each cell type.  
4. *Result Generation* – A summary generation of WBC cells.

## 🧪 Future Enhancements

- Integration of *disease prediction* based on WBC patterns.  
- Real-time microscope feed analysis.  
- Exportable *PDF reports* for lab documentation.  
- Dashboard analytics for patient data management.

---

