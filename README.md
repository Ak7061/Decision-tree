# Student Placement Intelligence Platform

End-to-end machine learning application for student placement and salary prediction. The project is organized for a Next.js frontend, FastAPI backend, ML training code, Docker containers, and GitHub Actions CI/CD.

## Current Status

This repository now contains the starter structure needed to build the application. The backend and frontend are scaffolds with working health/prediction contracts, and the ML folder is ready for training code, datasets, notebooks, and saved models.

## Main Folders

- `frontend/decision_tree_frontend/` - Next.js user interface.
- `backend/` - FastAPI REST API.
- `ml/` - data science notebooks, preprocessing, training, evaluation, and model artifacts.
- `decision-tree-visualizer/` - reserved module for the decision tree visualization feature.
- `.github/workflows/` - GitHub Actions CI/CD pipeline.
- `scripts/` - maintenance scripts, including project structure generation.

## Important Docs

- `PROJECT_STRUCTURE.md` - generated repository structure. Update it after adding, deleting, or moving files.
- `APPLICATION_REQUIREMENTS.md` - checklist of everything required to complete the application.
- `student-placement-intelligence-platform(1).md` - original project description.

## Keep Project Structure Updated

Run this command from `D:\Aiml_project` whenever files or folders change:

```powershell
python scripts/update_project_structure.py
```

CI also checks the file:

```powershell
python scripts/update_project_structure.py --check
```

If `PROJECT_STRUCTURE.md` is outdated, GitHub Actions will fail until you regenerate and commit it.

## Local Backend Setup

```powershell
cd D:\Aiml_project\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

API docs:

```text
http://localhost:8000/docs
```

## Local Frontend Setup

```powershell
cd D:\Aiml_project\frontend\decision_tree_frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## ML Setup

```powershell
cd D:\Aiml_project\ml
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python src\train.py
python src\evaluate.py
```

## Docker Setup

Run both services:

```powershell
cd D:\Aiml_project
docker compose up --build
```

Backend:

```text
http://localhost:8000
```

Frontend:

```text
http://localhost:8080
```

## CI/CD

The workflow in `.github/workflows/ci-cd.yml` runs on pushes and pull requests to `main`.

It checks:

- project structure docs are current;
- backend dependencies install;
- backend tests pass;
- frontend dependencies install;
- frontend build succeeds;
- backend and frontend Docker images build.

Deployment is intentionally not enabled yet because the target platform is not selected. After choosing Render, Railway, Vercel, Netlify, AWS, Azure, or another host, add deployment secrets in GitHub and extend the workflow.
