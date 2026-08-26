# Project Structure

This file shows the repository structure that should be visible in Git. It is maintained by `scripts/update_project_structure.py`.

Update it after adding, deleting, or moving files:

```powershell
python scripts/update_project_structure.py
```

CI verifies this file with:

```powershell
python scripts/update_project_structure.py --check
```

<!-- PROJECT_STRUCTURE:START -->
```text
.
|-- .github/
|   `-- workflows/
|       `-- ci-cd.yml
|-- backend/
|   |-- app/
|   |   |-- __init__.py
|   |   |-- main.py
|   |   `-- schemas.py
|   |-- tests/
|   |   `-- test_api.py
|   |-- Dockerfile
|   |-- pytest.ini
|   `-- requirements.txt
|-- decision-tree-visualizer/
|   `-- README.md
|-- frontend/
|   `-- decision_tree_frontend/
|       |-- app/
|       |   |-- favicon.ico
|       |   |-- globals.css
|       |   |-- layout.tsx
|       |   `-- page.tsx
|       |-- public/
|       |   |-- file.svg
|       |   |-- globe.svg
|       |   |-- next.svg
|       |   |-- vercel.svg
|       |   `-- window.svg
|       |-- .dockerignore
|       |-- .env.example
|       |-- .gitignore
|       |-- 1122].png
|       |-- AGENTS.md
|       |-- CLAUDE.md
|       |-- Dockerfile
|       |-- eslint.config.mjs
|       |-- next.config.ts
|       |-- package-lock.json
|       |-- package.json
|       |-- postcss.config.mjs
|       |-- README.md
|       `-- tsconfig.json
|-- ml/
|   |-- data/
|   |   `-- .gitkeep
|   |-- models/
|   |   `-- .gitkeep
|   |-- notebooks/
|   |   `-- .gitkeep
|   |-- src/
|   |   |-- evaluate.py
|   |   |-- preprocessing.py
|   |   `-- train.py
|   `-- requirements.txt
|-- scripts/
|   `-- update_project_structure.py
|-- .gitignore
|-- APPLICATION_REQUIREMENTS.md
|-- docker-compose.yml
|-- PROJECT_STRUCTURE.md
|-- README.md
`-- student-placement-intelligence-platform(1).md
```
<!-- PROJECT_STRUCTURE:END -->

## Structure Rules

- Keep source code outside virtual environments.
- Do not commit `venv/`, `.venv/`, `node_modules/`, build output, local `.env` files, datasets, or trained model binaries unless explicitly needed.
- Put backend API code in `backend/app`.
- Put backend tests in `backend/tests`.
- Put Next.js App Router code in `frontend/decision_tree_frontend/app`.
- Put notebooks, data, ML source code, and model artifacts under `ml`.
- Update this file by running `python scripts/update_project_structure.py` before committing structure changes.
