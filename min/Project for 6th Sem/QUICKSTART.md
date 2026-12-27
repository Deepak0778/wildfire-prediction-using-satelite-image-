# 🚀 Quick Start Guide

## Installation (2 minutes)

### 1. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 2. Run the Application

```bash
python app.py
```

### 3. Open in Browser

```
http://localhost:5000
```

That's it! 🎉

## 📱 Using the Application

### Home Page
- Overview of the wildfire prediction system
- Click "Start Prediction" to begin

### Prediction Page
1. **Upload Image**: Drag and drop or click to browse
2. **Preview**: Review your image before prediction
3. **Analyze**: Click "Analyze Image" button
4. **Results**: View risk level, confidence, and factors
5. **Download**: Export report if needed

### About Page
- Learn about the technology and mission
- Understand CNN + LSTM integration

## 🔧 Project Structure

```
wildfire-prediction/
├── app.py                    # Backend (Flask)
├── templates/
│   ├── layout.html          # Base template
│   ├── home.html            # Home page
│   ├── about.html           # About page
│   └── prediction.html      # Prediction interface
├── static/
│   ├── css/style.css        # All styles
│   ├── js/prediction.js     # Upload & prediction logic
│   └── uploads/             # Uploaded images
└── requirements.txt         # Dependencies
```

## ⚠️ Current Status

**This is a DEMO version** with dummy predictions. The prediction logic in `app.py` (line 53) uses random values.

To integrate a real ML model:
1. Train your CNN + LSTM model
2. Replace `get_prediction_dummy()` function
3. See README.md for detailed integration guide

## 🎨 Key Features

✅ Drag & drop image upload  
✅ Live image preview  
✅ AJAX predictions (no page reload)  
✅ Beautiful responsive UI  
✅ Detailed risk assessment display  
✅ Downloadable reports  
✅ Error handling & validation  
✅ Mobile-friendly design  

## 🆘 Troubleshooting

**Port already in use?**
```bash
python app.py --port 8000
# Or edit app.py line 218: app.run(port=8000)
```

**Missing dependencies?**
```bash
pip install --upgrade -r requirements.txt
```

**Images not uploading?**
- Check file size (max 16MB)
- Ensure format is PNG, JPG, JPEG, or TIFF

## 📞 Need Help?

Check the full README.md for:
- Detailed ML model integration
- API documentation
- Deployment guides
- Security best practices

---

**Happy predicting! 🔥🌲**
