"""
Wildfire Prediction using Satellite Imagery
Flask Backend Application

This application provides a web interface for predicting wildfire risks
from satellite imagery using deep learning models (CNN + LSTM).
"""

from flask import Flask, render_template, request, jsonify
import os
import random
from datetime import datetime
from werkzeug.utils import secure_filename
import json

# Initialize Flask application
app = Flask(__name__)

# ============================================================================
# CONFIGURATION
# ============================================================================

# Upload settings
UPLOAD_FOLDER = 'static/uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'tif', 'tiff'}
MAX_FILE_SIZE = 16 * 1024 * 1024  # 16MB max file size

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE
app.config['SECRET_KEY'] = 'wildfire-prediction-secret-key-2026'  # Change in production

# Create necessary directories
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs('static/css', exist_ok=True)
os.makedirs('static/js', exist_ok=True)
os.makedirs('static/images', exist_ok=True)

# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def allowed_file(filename):
    """
    Check if the uploaded file has an allowed extension.
    
    Args:
        filename (str): Name of the uploaded file
        
    Returns:
        bool: True if file extension is allowed, False otherwise
    """
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def get_prediction_dummy(image_path):
    """
    PLACEHOLDER FUNCTION for ML model prediction.
    
    This function simulates a prediction. Replace this with actual
    CNN + LSTM model inference when ready.
    
    Args:
        image_path (str): Path to the uploaded image
        
    Returns:
        dict: Prediction results with risk level, confidence, and details
    """
    
    # TODO: Replace with actual model prediction
    # Example integration:
    # from models.wildfire_model import WildfirePredictor
    # predictor = WildfirePredictor('path/to/model.h5')
    # result = predictor.predict(image_path)
    
    # Simulate prediction with random results
    risk_level = random.choice(['High Risk', 'Moderate Risk', 'Low Risk', 'No Risk'])
    confidence = round(random.uniform(0.75, 0.99), 2)
    
    # Determine risk category and additional info
    if risk_level == 'High Risk':
        status = 'danger'
        icon = '🔥'
        message = 'Immediate wildfire threat detected. Evacuation recommended.'
        risk_factors = [
            'High temperature anomalies detected',
            'Low vegetation moisture content',
            'Strong wind patterns observed',
            'Dry weather conditions present'
        ]
    elif risk_level == 'Moderate Risk':
        status = 'warning'
        icon = '⚠️'
        message = 'Elevated wildfire risk. Close monitoring required.'
        risk_factors = [
            'Moderate temperature increase',
            'Decreasing vegetation health',
            'Variable wind conditions'
        ]
    elif risk_level == 'Low Risk':
        status = 'caution'
        icon = '🟡'
        message = 'Low probability of wildfire. Normal monitoring sufficient.'
        risk_factors = [
            'Normal temperature ranges',
            'Adequate vegetation moisture',
            'Stable atmospheric conditions'
        ]
    else:  # No Risk
        status = 'safe'
        icon = '✅'
        message = 'No wildfire indicators detected. Area appears safe.'
        risk_factors = [
            'Optimal moisture levels',
            'Healthy vegetation coverage',
            'Favorable weather conditions'
        ]
    
    return {
        'risk_level': risk_level,
        'confidence': confidence,
        'status': status,
        'icon': icon,
        'message': message,
        'risk_factors': risk_factors,
        'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'model_version': 'v1.0-dummy'  # Update when using real model
    }


# ============================================================================
# ROUTES - PAGE RENDERING
# ============================================================================

@app.route('/')
@app.route('/home')
def home():
    """Render the home page with hero section."""
    return render_template('home.html')


@app.route('/about')
def about():
    """Render the about page with project information."""
    return render_template('about.html')


@app.route('/prediction')
def prediction():
    """Render the prediction page with image upload interface."""
    return render_template('prediction.html')


# ============================================================================
# API ROUTES - PREDICTION ENDPOINT
# ============================================================================

@app.route('/api/predict', methods=['POST'])
def predict():
    """
    API endpoint for wildfire prediction.
    
    Accepts: Multipart form data with 'image' file
    Returns: JSON with prediction results
    """
    
    try:
        # Validate request has file
        if 'image' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No image file provided'
            }), 400
        
        file = request.files['image']
        
        # Check if file was selected
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        # Validate file type
        if not allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': f'Invalid file type. Allowed types: {", ".join(ALLOWED_EXTENSIONS)}'
            }), 400
        
        # Secure the filename and save
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        unique_filename = f"{timestamp}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        file.save(filepath)
        
        # Get prediction (currently dummy, replace with real model)
        prediction_result = get_prediction_dummy(filepath)
        
        # Add image URL to response
        prediction_result['image_url'] = f'/static/uploads/{unique_filename}'
        prediction_result['success'] = True
        
        return jsonify(prediction_result), 200
    
    except Exception as e:
        app.logger.error(f"Prediction error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'An error occurred during prediction. Please try again.'
        }), 500


# ============================================================================
# ERROR HANDLERS
# ============================================================================

@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file size too large error."""
    return jsonify({
        'success': False,
        'error': 'File size too large. Maximum size is 16MB.'
    }), 413


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return render_template('404.html'), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    return render_template('500.html'), 500


# ============================================================================
# APPLICATION ENTRY POINT
# ============================================================================

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
