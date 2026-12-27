# 🔥 Wildfire Prediction using Satellite Imagery

A modern, professional Flask-based web application for predicting wildfire risks using satellite imagery and deep learning (CNN + LSTM). Features a clean, responsive UI with forest and wildfire theme, drag-and-drop image upload, and real-time prediction results.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Forest & Wildfire Theme**: Professional dark theme with forest background
- **Smooth Animations**: Subtle transitions and hover effects
- **Toast Notifications**: User-friendly error and success messages

### 🖼️ Image Upload Interface
- **Drag & Drop**: Intuitive drag-and-drop file upload
- **Image Preview**: Live preview before prediction
- **File Validation**: Type and size checking (PNG, JPG, JPEG, TIFF up to 16MB)
- **Progress Feedback**: Loading states and visual feedback

### 🧠 AI Prediction System
- **AJAX-based Prediction**: No page reload required
- **Detailed Results**: Risk level, confidence score, and risk factors
- **Downloadable Reports**: Export prediction results as text file
- **Structured for ML Integration**: Easy to plug in real CNN + LSTM models

### 📱 Responsive Pages
- **Home Page**: Hero section with CTA, features, workflow, and statistics
- **About Page**: Project mission, technology stack, and impact
- **Prediction Page**: Upload interface with results display
- **Error Pages**: Custom 404 and 500 error pages

## 📁 Project Structure

```
wildfire-prediction/
├── app.py                          # Flask backend application
├── templates/
│   ├── layout.html                 # Base template with navbar & footer
│   ├── home.html                   # Home page with hero section
│   ├── about.html                  # About page with project details
│   ├── prediction.html             # Prediction interface
│   ├── 404.html                    # 404 error page
│   └── 500.html                    # 500 error page
├── static/
│   ├── css/
│   │   └── style.css              # Main stylesheet (comprehensive)
│   ├── js/
│   │   └── prediction.js          # Prediction page JavaScript
│   ├── uploads/                   # Uploaded images storage
│   └── images/                    # Static images (if needed)
├── requirements.txt               # Python dependencies
└── README.md                      # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment (recommended)

### Installation

1. **Clone or extract the project**
   ```bash
   cd wildfire-prediction
   ```

2. **Create virtual environment** (recommended)
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the Flask server**
   ```bash
   python app.py
   ```

2. **Open browser**
   ```
   http://localhost:5000
   ```

3. **Navigate the app**
   - Home: Overview and features
   - About: Project details and technology
   - Prediction: Upload images and get predictions

## 🧪 Current Implementation

### Dummy Prediction Logic

Currently, the application uses **placeholder prediction logic** that returns random results:
- High Risk, Moderate Risk, Low Risk, or No Risk
- Random confidence scores (75-99%)
- Sample risk factors

This is intentional to allow you to:
1. Test the full user interface and workflow
2. Understand the data structure expected by the frontend
3. Easily replace with real ML model predictions

## 🤖 Integrating Real ML Model

### Step 1: Prepare Your Model

Train your CNN + LSTM model and save it:

```python
# Example using TensorFlow/Keras
model.save('models/wildfire_model.h5')
```

### Step 2: Create Model Wrapper

Create `models/wildfire_model.py`:

```python
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image

class WildfirePredictor:
    def __init__(self, model_path):
        self.model = load_model(model_path)
        
    def preprocess_image(self, image_path):
        """
        Preprocess satellite image for model input
        """
        img = Image.open(image_path)
        img = img.resize((224, 224))  # Adjust to your model's input size
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        return img_array
    
    def predict(self, image_path):
        """
        Make prediction on satellite image
        """
        # Preprocess
        processed_image = self.preprocess_image(image_path)
        
        # Predict
        prediction = self.model.predict(processed_image)
        
        # Parse results
        risk_levels = ['No Risk', 'Low Risk', 'Moderate Risk', 'High Risk']
        risk_idx = np.argmax(prediction[0])
        confidence = float(prediction[0][risk_idx])
        
        return {
            'risk_level': risk_levels[risk_idx],
            'confidence': confidence,
            'prediction_array': prediction[0].tolist()
        }
```

### Step 3: Update `app.py`

Replace the `get_prediction_dummy()` function:

```python
# Import your model
from models.wildfire_model import WildfirePredictor

# Initialize model (do this once, outside the function)
predictor = WildfirePredictor('models/wildfire_model.h5')

def get_prediction_real(image_path):
    """
    Real ML model prediction
    """
    try:
        # Get prediction from model
        result = predictor.predict(image_path)
        
        risk_level = result['risk_level']
        confidence = result['confidence']
        
        # Map to status
        status_map = {
            'High Risk': 'danger',
            'Moderate Risk': 'warning',
            'Low Risk': 'caution',
            'No Risk': 'safe'
        }
        status = status_map.get(risk_level, 'safe')
        
        # Map to icon
        icon_map = {
            'High Risk': '🔥',
            'Moderate Risk': '⚠️',
            'Low Risk': '🟡',
            'No Risk': '✅'
        }
        icon = icon_map.get(risk_level, '✅')
        
        # Generate message based on risk
        # ... (add your logic here)
        
        return {
            'risk_level': risk_level,
            'confidence': confidence,
            'status': status,
            'icon': icon,
            'message': message,
            'risk_factors': risk_factors,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'model_version': 'v1.0-production'
        }
        
    except Exception as e:
        print(f"Prediction error: {e}")
        raise
```

### Step 4: Update Prediction Route

In `app.py`, replace the call:

```python
# Old: prediction_result = get_prediction_dummy(filepath)
# New: 
prediction_result = get_prediction_real(filepath)
```

## 📊 Model Requirements

Your ML model should output data compatible with the frontend:

### Required Fields:
```python
{
    'risk_level': str,        # 'High Risk', 'Moderate Risk', 'Low Risk', 'No Risk'
    'confidence': float,      # 0.0 to 1.0
    'status': str,           # 'danger', 'warning', 'caution', 'safe'
    'icon': str,             # Emoji or icon
    'message': str,          # User-friendly message
    'risk_factors': list,    # List of detected risk factors
    'timestamp': str,        # ISO format timestamp
    'model_version': str     # Model version identifier
}
```

## 🛠️ Technology Stack

### Backend
- **Flask 2.3+**: Web framework
- **Python 3.8+**: Programming language
- **Werkzeug**: File handling and security

### Frontend
- **HTML5**: Structure
- **CSS3**: Styling with custom variables
- **JavaScript ES6+**: Interactivity
- **Font Awesome 6**: Icons
- **Google Fonts**: Typography (Inter, Poppins)

### ML Integration (Not Included)
- **TensorFlow/Keras**: Deep learning framework
- **NumPy**: Numerical operations
- **Pillow**: Image processing
- **scikit-learn**: Additional ML utilities

## 🎨 Customization

### Colors

Edit CSS variables in `static/css/style.css`:

```css
:root {
    --primary-color: #2e7d32;      /* Forest Green */
    --accent-color: #ff5722;       /* Fire Orange */
    --danger-color: #d32f2f;       /* High Risk Red */
    /* ... more colors */
}
```

### Content

- **Home Page**: Edit `templates/home.html`
- **About Page**: Edit `templates/about.html`
- **Prediction Page**: Edit `templates/prediction.html`

### Styling

- Main styles: `static/css/style.css`
- Responsive breakpoints: 1024px, 768px, 480px

## 📝 API Endpoints

### POST `/api/predict`

Predict wildfire risk from uploaded image.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `image` file

**Response:**
```json
{
    "success": true,
    "risk_level": "High Risk",
    "confidence": 0.95,
    "status": "danger",
    "icon": "🔥",
    "message": "Immediate wildfire threat detected.",
    "risk_factors": [
        "High temperature anomalies detected",
        "Low vegetation moisture content"
    ],
    "timestamp": "2026-03-02 14:30:25",
    "model_version": "v1.0",
    "image_url": "/static/uploads/image.jpg"
}
```

**Error Response:**
```json
{
    "success": false,
    "error": "Error message"
}
```

## 🔒 Security Notes

1. **File Upload**:
   - Maximum file size: 16MB
   - Allowed types: PNG, JPG, JPEG, TIFF
   - Filenames are sanitized using `secure_filename()`

2. **Production Deployment**:
   - Change `SECRET_KEY` in `app.py`
   - Set `debug=False`
   - Use production WSGI server (Gunicorn, uWSGI)
   - Add rate limiting for API endpoints
   - Implement authentication if needed

3. **File Storage**:
   - Consider cloud storage (AWS S3, Google Cloud Storage)
   - Implement file cleanup for old uploads
   - Add virus scanning for uploaded files

## 🚀 Deployment

### Using Gunicorn (Production)

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Using Docker

Create `Dockerfile`:

```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

Build and run:

```bash
docker build -t wildfire-prediction .
docker run -p 5000:5000 wildfire-prediction
```

## 📄 Requirements

Create `requirements.txt`:

```
Flask==2.3.0
Werkzeug==2.3.0
Pillow==10.0.0

# Add when integrating real ML model:
# tensorflow==2.13.0
# numpy==1.24.0
# scikit-learn==1.3.0
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📧 Contact

For questions or support:
- Email: info@wildfireai.com
- GitHub: [Your GitHub Profile]

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Satellite imagery sources: Sentinel-2, Landsat 8, MODIS
- Icons: Font Awesome
- Fonts: Google Fonts (Inter, Poppins)
- Background images: Unsplash

---

**Built with ❤️ for disaster prevention and environmental protection**
