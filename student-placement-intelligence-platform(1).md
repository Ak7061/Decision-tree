# Student Placement Intelligence Platform

## Project Description

**Student Placement Intelligence Platform** is an end-to-end machine
learning application designed to analyze student academic and
professional attributes and provide placement-related predictions.

The project implements **K-Nearest Neighbors (KNN), Logistic Regression,
Linear Regression, and Decision Tree** algorithms to solve different
prediction and analysis problems. Along with machine learning, the
project includes a **React-based user interface, FastAPI backend,
Git/GitHub workflow, Docker containerization, and CI/CD using GitHub
Actions**.

## Key Features

-   **Placement Prediction:** Uses Logistic Regression, KNN, and
    Decision Tree to predict whether a student is likely to get placed.
-   **Salary Prediction:** Uses Linear Regression to estimate the
    expected salary/package of a student.
-   **Model Comparison:** Compares classification and regression models
    using appropriate evaluation metrics.
-   **KNN Analysis:** Includes feature scaling, K selection,
    distance-based classification, and hyperparameter tuning.
-   **Decision Tree Analysis:** Explores Gini/Entropy, Information Gain,
    tree depth, overfitting, and feature importance.
-   **Interactive UI:** React + Tailwind CSS interface where users can
    enter student details and view predictions and model results.
-   **ML Backend:** FastAPI exposes trained machine learning models
    through REST APIs.
-   **Git & GitHub:** Uses version control with feature branches,
    commits, pull requests, and merges.
-   **CI/CD:** GitHub Actions automatically runs tests, validates the
    application, builds Docker images, and supports deployment.
-   **Docker:** Containerizes the frontend and backend to provide
    consistent development and deployment environments.

## Machine Learning Problems

### Placement Classification

Predict whether a student will be placed using:

-   K-Nearest Neighbors
-   Logistic Regression
-   Decision Tree

Classification models can be evaluated using:

-   Accuracy
-   Precision
-   Recall
-   F1-score
-   Confusion Matrix

### Salary Prediction

Predict the expected salary/package of a placed student using:

-   Linear Regression

The regression model can be evaluated using:

-   MAE
-   MSE
-   RMSE
-   R² Score

## Technology Stack

### Machine Learning

-   Python
-   Pandas
-   NumPy
-   Scikit-learn
-   Jupyter Notebook

### ML Algorithms

-   K-Nearest Neighbors (KNN)
-   Logistic Regression
-   Linear Regression
-   Decision Tree

### Backend

-   FastAPI
-   REST API
-   Pydantic

### Frontend

-   React
-   Tailwind CSS

### DevOps

-   Git
-   GitHub
-   GitHub Actions
-   Docker
-   Docker Compose

## High-Level Architecture

``` text
Student
   |
   v
React UI
   |
   v
FastAPI Backend
   |
   v
Preprocessing Pipeline
   |
   +----------------+----------------+
   |                |                |
   v                v                v
  KNN           Logistic         Decision
                Regression         Tree
   |                |                |
   +----------------+----------------+
                    |
                    v
             Placement Result

Student Features
      |
      v
Linear Regression
      |
      v
Salary Prediction
```

## Development Workflow

``` text
Feature Development
        |
        v
      Git
        |
        v
Feature Branch
        |
        v
Commit & Push
        |
        v
GitHub Pull Request
        |
        v
GitHub Actions
        |
        v
Automated Tests
        |
        v
Docker Build
        |
        v
Merge to Main
        |
        v
Deployment
```

## Project Structure

``` text
student-ai/
|
|-- frontend/                 # React + Tailwind CSS
|
|-- backend/                  # FastAPI
|   |-- app/
|   |-- tests/
|   |-- requirements.txt
|   `-- Dockerfile
|
|-- ml/
|   |-- data/
|   |-- notebooks/
|   |-- src/
|   `-- models/
|
|-- .github/
|   `-- workflows/            # GitHub Actions CI/CD
|
|-- docker-compose.yml
|-- .gitignore
`-- README.md
```

## CI/CD Pipeline

The project uses **GitHub Actions** to automate software quality checks
and deployment workflows.

The CI pipeline can perform:

1.  Install frontend and backend dependencies.
2.  Run frontend linting and tests.
3.  Run backend tests.
4.  Validate the machine learning pipeline.
5.  Check model performance against minimum thresholds.
6.  Build Docker images.
7.  Allow merging when required checks pass.

The CD pipeline can later deploy the application automatically after
changes are merged into the `main` branch.

## Main Objective

The main objective of this project is to understand the complete machine
learning engineering lifecycle rather than only training machine
learning models.

``` text
Data
  ↓
EDA
  ↓
Data Preprocessing
  ↓
Feature Engineering
  ↓
Model Development
  ↓
Model Evaluation
  ↓
FastAPI
  ↓
React UI
  ↓
Git & GitHub
  ↓
CI
  ↓
Docker
  ↓
CD
  ↓
Deployment
```

The project combines **Machine Learning, Full-Stack Development,
Software Engineering, Version Control, Containerization, and DevOps**
into a single end-to-end application.
