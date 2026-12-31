🔥 Wildfire Prediction Using Satellite Images

📌 Project Overview

Wildfire Prediction Using Satellite Images is a Deep Learning-based application designed to identify potential wildfire risks by analyzing satellite images.

The system uses a pre-trained MobileNetV2 model to classify uploaded images and predict whether an area is at risk of wildfire. It provides a simple web interface where users can upload satellite images and receive prediction results.

The main objective of this project is to support early wildfire risk identification through image classification and help improve environmental monitoring and disaster awareness.

🎯 Objectives

- Analyze satellite images using Deep Learning techniques.
- Identify potential wildfire-prone areas through image classification.
- Develop an easy-to-use web application for image uploads.
- Provide quick prediction results based on the trained model.
- Support wildfire monitoring and environmental safety awareness.

🛠️ Technologies Used

Technology| Purpose
Python| Backend development
TensorFlow / Keras| Deep Learning model
MobileNetV2| Image classification
Flask| Web application framework
OpenCV| Image processing
NumPy| Numerical operations
Pandas| Data handling
HTML & CSS| Frontend development

🧠 Deep Learning Model

The project uses MobileNetV2, a lightweight Convolutional Neural Network (CNN) architecture based on transfer learning.

Model Workflow

1. Upload a satellite image.
2. Preprocess the image.
3. Resize the image to 224 × 224 pixels.
4. Pass the image to the trained MobileNetV2 model.
5. Analyze the prediction probability.
6. Display the classification result.

The application uses a prediction threshold of 0.5 to classify the uploaded image into the corresponding category.

⚙️ Key Features

- Satellite image upload functionality.
- Deep Learning-based image classification.
- Automated image preprocessing.
- Wildfire risk prediction.
- User-friendly web interface.
- Fast prediction using a lightweight CNN architecture.
- Prediction results displayed on the web application.

📂 Project Structure

Wildfire-Prediction/
│
├── app.py
├── wildfire_model.h5
├── requirements.txt
│
├── static/
│   └── uploads/
│
├── templates/
│   └── index.html
│
└── README.md

🚀 Installation and Setup

1. Clone the Repository

git clone https://github.com/your-username/Wildfire-Prediction.git

2. Navigate to the Project Directory

cd Wildfire-Prediction

3. Create a Virtual Environment

python -m venv venv

4. Activate Virtual Environment

Windows:

venv\Scripts\activate

5. Install Dependencies

pip install -r requirements.txt

6. Run the Application

python app.py

7. Open in Browser

http://127.0.0.1:5000/

📸 Application Workflow

1. Open the web application.
2. Select and upload a satellite image.
3. Click the prediction button.
4. The system processes the uploaded image.
5. View the predicted wildfire classification result.

🔮 Future Enhancements

- Integrate real-time satellite imagery.
- Implement geographical wildfire risk mapping.
- Improve prediction accuracy using larger datasets.
- Add weather and temperature information.
- Develop an interactive wildfire monitoring dashboard.
- Integrate notification alerts for high-risk areas.

⚠️ Limitations

- Prediction accuracy depends on the quality and diversity of training data.
- The current application analyzes uploaded images rather than continuously monitoring satellite feeds.
- Model predictions should not be treated as confirmed wildfire alerts.
- Real-world deployment requires validation with satellite and environmental data.

👨‍💻 Author

Vanapalli Deepak

B.Tech – Computer Science and Engineering
GIET University, Gunupur, Odisha

Areas of Interest: Machine Learning | Deep Learning | Full-Stack Web Development

---

⭐ If you find this project interesting, feel free to explore the repository and contribute!
