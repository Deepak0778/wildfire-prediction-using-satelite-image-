/**
 * Wildfire Prediction - Frontend JavaScript
 * Handles image upload, preview, drag-and-drop, and prediction API calls
 */

// ============================================================================
// DOM ELEMENTS
// ============================================================================
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const browseBtn = document.getElementById('browseBtn');
const uploadContent = document.getElementById('uploadContent');
const imagePreviewWrapper = document.getElementById('imagePreviewWrapper');
const imagePreview = document.getElementById('imagePreview');
const removeImageBtn = document.getElementById('removeImageBtn');
const imageInfo = document.getElementById('imageInfo');
const imageName = document.getElementById('imageName');
const predictBtn = document.getElementById('predictBtn');
const resultsCard = document.getElementById('resultsCard');
const loadingState = document.getElementById('loadingState');
const resultsDisplay = document.getElementById('resultsDisplay');
const analyzeAnotherBtn = document.getElementById('analyzeAnotherBtn');
const downloadReportBtn = document.getElementById('downloadReportBtn');

// Result elements
const resultIcon = document.getElementById('resultIcon');
const resultTitle = document.getElementById('resultTitle');
const resultMessage = document.getElementById('resultMessage');
const riskLevel = document.getElementById('riskLevel');
const confidence = document.getElementById('confidence');
const timestamp = document.getElementById('timestamp');
const modelVersion = document.getElementById('modelVersion');
const riskFactorsList = document.getElementById('riskFactorsList');

// ============================================================================
// STATE MANAGEMENT
// ============================================================================
let selectedFile = null;
let currentPrediction = null;

// ============================================================================
// EVENT LISTENERS
// ============================================================================

// Browse button click
browseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    imageInput.click();
});

// Upload area click
uploadArea.addEventListener('click', (e) => {
    if (e.target !== removeImageBtn && !e.target.closest('.remove-image-btn')) {
        imageInput.click();
    }
});

// File input change
imageInput.addEventListener('change', handleFileSelect);

// Drag and drop events
uploadArea.addEventListener('dragover', handleDragOver);
uploadArea.addEventListener('dragleave', handleDragLeave);
uploadArea.addEventListener('drop', handleDrop);

// Remove image button
removeImageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    removeImage();
});

// Predict button
predictBtn.addEventListener('click', handlePrediction);

// Analyze another button
if (analyzeAnotherBtn) {
    analyzeAnotherBtn.addEventListener('click', resetPrediction);
}

// Download report button
if (downloadReportBtn) {
    downloadReportBtn.addEventListener('click', downloadReport);
}

// ============================================================================
// FILE HANDLING FUNCTIONS
// ============================================================================

/**
 * Handle file selection from input
 */
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        validateAndPreviewFile(file);
    }
}

/**
 * Handle drag over event
 */
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.add('dragover');
}

/**
 * Handle drag leave event
 */
function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('dragover');
}

/**
 * Handle file drop
 */
function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file) {
        validateAndPreviewFile(file);
    }
}

/**
 * Validate file and show preview
 */
function validateAndPreviewFile(file) {
    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/tiff'];
    if (!validTypes.includes(file.type)) {
        showError('Invalid file type. Please upload PNG, JPG, JPEG, or TIFF image.');
        return;
    }
    
    // Validate file size (16MB max)
    const maxSize = 16 * 1024 * 1024;
    if (file.size > maxSize) {
        showError('File size too large. Maximum size is 16MB.');
        return;
    }
    
    // Store file and show preview
    selectedFile = file;
    displayImagePreview(file);
}

/**
 * Display image preview
 */
function displayImagePreview(file) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        imageName.textContent = file.name;
        
        // Hide upload content, show preview
        uploadContent.hidden = true;
        imagePreviewWrapper.hidden = false;
        
        // Enable predict button
        predictBtn.disabled = false;
    };
    
    reader.onerror = () => {
        showError('Error reading file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

/**
 * Remove selected image
 */
function removeImage() {
    selectedFile = null;
    imageInput.value = '';
    imagePreview.src = '';
    
    // Show upload content, hide preview
    uploadContent.hidden = false;
    imagePreviewWrapper.hidden = true;
    
    // Disable predict button
    predictBtn.disabled = true;
    
    // Hide results if shown
    if (resultsCard && !resultsCard.hidden) {
        resultsCard.hidden = true;
    }
}

// ============================================================================
// PREDICTION FUNCTIONS
// ============================================================================

/**
 * Handle prediction request
 */
async function handlePrediction() {
    if (!selectedFile) {
        showError('Please select an image first.');
        return;
    }
    
    // Show results card with loading state
    resultsCard.hidden = false;
    loadingState.hidden = false;
    resultsDisplay.hidden = true;
    
    // Scroll to results
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Disable predict button during processing
    predictBtn.disabled = true;
    predictBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Processing...</span>';
    
    try {
        // Prepare form data
        const formData = new FormData();
        formData.append('image', selectedFile);
        
        // Make API request
        const response = await fetch('/api/predict', {
            method: 'POST',
            body: formData
        });
        
        // Parse response
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Prediction failed');
        }
        
        // Store prediction
        currentPrediction = data;
        
        // Display results
        displayPredictionResults(data);
        
    } catch (error) {
        console.error('Prediction error:', error);
        showError(error.message || 'An error occurred during prediction. Please try again.');
        resultsCard.hidden = true;
    } finally {
        // Re-enable predict button
        predictBtn.disabled = false;
        predictBtn.innerHTML = '<i class="fas fa-brain"></i> <span>Analyze Image</span>';
    }
}

/**
 * Display prediction results
 */
function displayPredictionResults(data) {
    // Hide loading, show results
    loadingState.hidden = true;
    resultsDisplay.hidden = false;
    
    // Update result icon and title
    resultIcon.textContent = data.icon || '🔥';
    resultTitle.textContent = data.risk_level || 'Unknown';
    resultTitle.className = `result-title ${data.status}`;
    
    // Update message
    resultMessage.textContent = data.message || 'Prediction completed.';
    
    // Update details
    riskLevel.textContent = data.risk_level || 'Unknown';
    confidence.textContent = `${Math.round(data.confidence * 100)}%` || 'N/A';
    timestamp.textContent = data.timestamp || new Date().toLocaleString();
    modelVersion.textContent = data.model_version || 'v1.0';
    
    // Update risk factors
    if (data.risk_factors && data.risk_factors.length > 0) {
        riskFactorsList.innerHTML = data.risk_factors
            .map(factor => `<li>${factor}</li>`)
            .join('');
    } else {
        riskFactorsList.innerHTML = '<li>No specific risk factors identified</li>';
    }
    
    // Smooth scroll to results
    setTimeout(() => {
        resultsDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

/**
 * Reset prediction interface
 */
function resetPrediction() {
    // Hide results
    resultsCard.hidden = true;
    loadingState.hidden = true;
    resultsDisplay.hidden = true;
    
    // Clear prediction data
    currentPrediction = null;
    
    // Remove image
    removeImage();
    
    // Scroll to upload area
    uploadArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Download prediction report
 */
function downloadReport() {
    if (!currentPrediction) {
        showError('No prediction data available to download.');
        return;
    }
    
    // Create report content
    const reportContent = `
WILDFIRE PREDICTION REPORT
================================

Risk Assessment
--------------------------------
Risk Level: ${currentPrediction.risk_level}
Confidence: ${Math.round(currentPrediction.confidence * 100)}%
Status: ${currentPrediction.status}

Message
--------------------------------
${currentPrediction.message}

Risk Factors Detected
--------------------------------
${currentPrediction.risk_factors.map((factor, idx) => `${idx + 1}. ${factor}`).join('\n')}

Analysis Details
--------------------------------
Timestamp: ${currentPrediction.timestamp}
Model Version: ${currentPrediction.model_version}

================================
Generated by WildfireAI Prediction System
© 2026 WildfireAI - All rights reserved
    `.trim();
    
    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wildfire-prediction-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccess('Report downloaded successfully!');
}

// ============================================================================
// UI FEEDBACK FUNCTIONS
// ============================================================================

/**
 * Show error message
 */
function showError(message) {
    // Create toast notification
    const toast = createToast(message, 'error');
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 5000);
}

/**
 * Show success message
 */
function showSuccess(message) {
    // Create toast notification
    const toast = createToast(message, 'success');
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

/**
 * Create toast notification element
 */
function createToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add toast styles if not already present
    if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            .toast {
                position: fixed;
                bottom: 2rem;
                right: 2rem;
                padding: 1rem 1.5rem;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                display: flex;
                align-items: center;
                gap: 0.75rem;
                font-weight: 500;
                z-index: 10000;
                opacity: 0;
                transform: translateX(400px);
                transition: all 0.3s ease;
            }
            
            .toast.show {
                opacity: 1;
                transform: translateX(0);
            }
            
            .toast-error {
                background: #ffebee;
                color: #d32f2f;
                border-left: 4px solid #d32f2f;
            }
            
            .toast-success {
                background: #e8f5e9;
                color: #388e3c;
                border-left: 4px solid #388e3c;
            }
            
            .toast i {
                font-size: 1.25rem;
            }
            
            @media (max-width: 768px) {
                .toast {
                    left: 1rem;
                    right: 1rem;
                    bottom: 1rem;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    return toast;
}

// ============================================================================
// INITIALIZATION
// ============================================================================

console.log('Wildfire Prediction System - Frontend Initialized');
console.log('Ready for image upload and prediction');
