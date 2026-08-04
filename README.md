# Customer Churn Prediction System

**Computational Intelligence Mini-Project (CIS6005)**  
**Cardiff Metropolitan University / ICBT**

**Student:** K.H. Shalani Nethmini

---

# Project Title

## Customer Churn Prediction System using Computational Intelligence (MLP & Random Forest)

---

# Project Description

This project is a full-stack machine learning web application developed to predict customer churn in the telecommunications domain.

The system applies Computational Intelligence techniques using:

- Multi-Layer Perceptron (MLP) Neural Network
- Random Forest Machine Learning Model

The application provides:

- Real-time customer churn prediction
- Churn probability scoring
- Risk classification
- Analytics dashboard

The system consists of:

- React.js frontend application
- FastAPI backend API
- Machine Learning prediction models
- CSV-based prediction history storage

---

# Objectives

The objectives of this project are:

- Develop a machine learning-based customer churn prediction system
- Compare MLP and Random Forest model performance
- Deploy the selected model through a web application
- Provide customer risk analysis through an interactive dashboard

---

# Key Features

- Real-time churn prediction
- Churn probability score generation
- High / Medium / Low risk classification
- Interactive analytics dashboard
- Prediction history tracking
- REST API using FastAPI
- Input validation using Pydantic
- MLP and Random Forest comparison
- Responsive React.js user interface

---

# System Architecture

```
React.js Frontend
        |
        | Axios HTTP Requests
        |
FastAPI Backend
        |
        |
Machine Learning Models
(MLP + Random Forest)
        |
        |
CSV Prediction Storage
(predictions.csv)
(latest_prediction.csv)
```

---

# Machine Learning Models

The system uses two machine learning models:

| Model                        | Purpose                   |
| ---------------------------- | ------------------------- |
| Multi-Layer Perceptron (MLP) | Main deployment model     |
| Random Forest                | Baseline comparison model |

The MLP model was selected as the deployed model because it provides better overall performance and probability-based churn prediction.

Random Forest was used as a baseline comparison model during experimentation to evaluate performance differences between ensemble learning and neural network approaches. The deployed application uses the MLP model for real-time customer churn prediction.

---

# Model Performance

| Model         | Accuracy | ROC-AUC | Precision | Recall | F1 Score | MAE    |
| ------------- | -------- | ------- | --------- | ------ | -------- | ------ |
| MLP           | 85.91%   | 0.9132  | 72%       | 61%    | 0.66     | 0.1409 |
| Random Forest | 81.81%   | 0.9130  | 56%       | 87%    | 0.68     | 0.1819 |

---

# Technologies Used

## Frontend

- React.js
- Axios
- React Router
- Recharts
- JavaScript (ES6+)

## Backend

- Python
- FastAPI
- Uvicorn
- Pydantic

## Machine Learning

- Scikit-learn
- Pandas
- NumPy
- Joblib

## Data Visualisation

- Matplotlib
- Seaborn

---

# Project Structure

```
CustomerChurnPrediction/

│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   └── models/
│   │       ├── mlp_churn_model.pkl
│   │
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── eslint.config.js
│   └── vite.config.js
│
├── images/
│
├── notebooks/
│
├── reports/
│   ├── predictions.csv
│   └── latest_prediction.csv
│
├── README.md
└── .gitignore
```

---

# Software Requirements

Required software:

- Python 3.9 or higher
- Node.js 16 or higher
- npm
- Git

---

# Backend Installation

The backend dependencies are stored in:

```
backend/requirements.txt
```

Open terminal:

```bash
cd D:\CustomerChurnPrediction
```

Create virtual environment:

```bash
python -m venv venv
```

Activate virtual environment:

Windows:

```bash
venv\Scripts\activate
```

Move to backend:

```bash
cd backend
```

Install required Python packages:

```bash
pip install -r requirements.txt
```

The requirements file contains:

- FastAPI
- Uvicorn
- Pydantic
- Pandas
- NumPy
- Scikit-learn
- Joblib
- Matplotlib
- Seaborn

---

# Frontend Installation

Open another terminal:

```bash
cd D:\CustomerChurnPrediction\frontend
```

Install React dependencies:

```bash
npm install
```

---

# Running the Application

## Start Backend

Terminal 1:

```bash
cd D:\CustomerChurnPrediction

venv\Scripts\activate

cd backend

uvicorn app.main:app --reload
```

Backend URL:

```
http://localhost:8000
```

API documentation:

```
http://localhost:8000/docs
```

---

## Start Frontend

Terminal 2:

```bash
cd D:\CustomerChurnPrediction\frontend

npm run dev
```

Frontend URL:

```
http://localhost:5173
```

---

# Data Storage

This project does not use a traditional database system.

Prediction results are stored using CSV files:

```
reports/

├── predictions.csv
└── latest_prediction.csv
```

These files are automatically updated when predictions are generated.

---

# Dataset

The dataset is not included in this repository according to the CIS6005 submission guidelines.

The dataset was obtained from the Kaggle competition:

**Playground Series S6E3**

Kaggle Link:

https://www.kaggle.com/competitions/playground-series-s6e3

---

# Kaggle Submission

Evidence of Kaggle submission and leaderboard ranking is included in the final project report.

---

# Usage

1. Start the FastAPI backend.
2. Start the React frontend.
3. Open the application in a browser.
4. Enter customer details.
5. Submit the prediction request.
6. View:
   - Churn prediction
   - Probability score
   - Risk level
7. View analytics dashboard.

---

# Git Repository Information

The GitHub repository follows the CIS6005 submission requirements.

Excluded files:

- Virtual environments (`venv`, `.venv`)
- React dependencies (`node_modules`)
- IDE files (`.idea`)
- Dataset files

The repository contains only source code, configuration files, documentation, and required project resources.

---

# Limitations

- MLP models have limited interpretability.
- Some churn customers may not be detected.
- Model performance depends on training data quality.
- The system does not currently support automatic model retraining.

---

# Future Improvements

Possible improvements:

- Add Explainable AI methods such as SHAP or LIME
- Implement automatic model retraining
- Add real-time streaming prediction
- Develop hybrid ensemble models

---

# Author

**Koku Hennadige Shalani Nethmini**

Cardiff Student ID: 20305856  
ICBT Student ID: CL/BSCSD/34/86

Module: CIS6005 – Computational Intelligence

Lecturer: Mr. Tharaka Galpaya

---

# Academic Notice

This project was developed as part of the CIS6005 Computational Intelligence assessment at Cardiff Metropolitan University / ICBT.
