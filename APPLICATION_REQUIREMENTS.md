# Application Requirements

Use this file as the project watchlist. It tracks what is required to complete the Student Placement Intelligence Platform.

## Product Scope

| Area | Requirement | Status |
| --- | --- | --- |
| Placement prediction | Predict placed/not placed from student inputs | Scaffolded |
| Salary prediction | Predict expected salary/package for placed students | Scaffolded |
| Model comparison | Compare KNN, Logistic Regression, Decision Tree, and Linear Regression metrics | Pending |
| Decision tree visualizer | Show tree depth, split logic, feature importance, and prediction path | Pending |
| Next.js UI | Form-based student input and prediction output | Scaffolded |
| FastAPI backend | REST API for health, placement prediction, and salary prediction | Scaffolded |
| Docker | Containerize backend and frontend | Scaffolded |
| CI/CD | Run docs check, backend tests, frontend build, and Docker build | Scaffolded |
| Deployment | Deploy frontend and backend after `main` merge | Pending target choice |

## Required Backend Work

| Requirement | Target File/Folder | Status |
| --- | --- | --- |
| Health endpoint | `backend/app/main.py` | Done |
| Placement prediction endpoint | `backend/app/main.py` | Placeholder logic |
| Salary prediction endpoint | `backend/app/main.py` | Placeholder logic |
| Request/response schemas | `backend/app/schemas.py` | Done |
| Load trained models | `backend/app/services/` | Pending |
| Input preprocessing service | `backend/app/services/` | Pending |
| Backend tests | `backend/tests/` | Starter tests |
| API Dockerfile | `backend/Dockerfile` | Done |

## Required ML Work

| Requirement | Target File/Folder | Status |
| --- | --- | --- |
| Raw dataset | `ml/data/` | Pending |
| Exploratory notebook | `ml/notebooks/` | Pending |
| Preprocessing pipeline | `ml/src/preprocessing.py` | Starter |
| Train KNN | `ml/src/train.py` | Pending |
| Train Logistic Regression | `ml/src/train.py` | Pending |
| Train Decision Tree | `ml/src/train.py` | Pending |
| Train Linear Regression | `ml/src/train.py` | Pending |
| Evaluate classification metrics | `ml/src/evaluate.py` | Pending |
| Evaluate regression metrics | `ml/src/evaluate.py` | Pending |
| Save trained models | `ml/models/` | Pending |
| Define minimum model thresholds | `ml/src/evaluate.py` | Pending |

## Required Frontend Work

| Requirement | Target File/Folder | Status |
| --- | --- | --- |
| Student input form | `frontend/decision_tree_frontend/app/page.tsx` | Pending |
| Placement result UI | `frontend/decision_tree_frontend/app/page.tsx` | Pending |
| Salary result UI | `frontend/decision_tree_frontend/app/page.tsx` | Pending |
| API base URL config | `frontend/decision_tree_frontend/.env.example` | Pending |
| Model comparison view | `frontend/decision_tree_frontend/app/` | Pending |
| Decision tree visualization view | `decision-tree-visualizer/` or `frontend/decision_tree_frontend/app/` | Pending |
| Frontend Dockerfile | `frontend/decision_tree_frontend/Dockerfile` | Done |

## Required DevOps Work

| Requirement | Target File/Folder | Status |
| --- | --- | --- |
| Root `.gitignore` | `.gitignore` | Done |
| Docker Compose | `docker-compose.yml` | Done |
| GitHub Actions workflow | `.github/workflows/ci-cd.yml` | Done |
| Project structure check | `scripts/update_project_structure.py` | Done |
| Docker image publishing | `.github/workflows/ci-cd.yml` | Pending |
| Production deployment | `.github/workflows/ci-cd.yml` | Pending target choice |
| GitHub repository secrets | GitHub repo settings | Pending |

## Minimum Definition Of Done

- Backend tests pass locally and in GitHub Actions.
- Frontend builds locally and in GitHub Actions.
- ML evaluation script reports model metrics.
- Model metrics meet agreed thresholds before deployment.
- Docker Compose starts the frontend and backend together.
- `PROJECT_STRUCTURE.md` is current.
- README setup instructions work from a fresh clone.
- Deployment target and secrets are documented before enabling CD.
