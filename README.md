# CivicMind AI – Smart Civic Grievance & Governance System

**Tagline:** *"From Citizen Complaints to Intelligent Governance."*

## Architecture Overview

- **Frontend (`frontend/`)**: React.js (Vite), Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React, React Leaflet + OpenStreetMap.
- **Backend (`backend/`)**: Python, Django 6, Django REST Framework, SimpleJWT (access/refresh + token blacklist), Django CORS Headers, PyMySQL.
- **AI Intelligence Engine (`backend/ai_engine/`)**:
  - `classifier.py`: TF-IDF (`ngram_range=(1,2)`) + Logistic Regression classifier across 8 civic categories, persisted via `joblib`.
  - `priority_predictor.py`: Hybrid NLP hazard signal + category baseline + duplicate cluster density scorer (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
  - `duplicate_detector.py`: Haversine geospatial proximity + TF-IDF cosine similarity (with optional `sentence-transformers` support).
  - `department_router.py`: Category-to-department mapping + least-loaded active officer assignment.
  - `image_analyzer.py`: Pillow + NumPy visual telemetry (resolution, exposure, texture complexity, scene cues).

## Quick Start

### 1. Backend (Django + AI Engine)
```bash
cd backend
python manage.py migrate
python manage.py seed_civicmind
python manage.py runserver 8000
```

#### Switching to MySQL 8.0
1. Run `backend/mysql_setup.sql` in MySQL 8.0 to create `civicmind_db`.
2. Copy `backend/.env.example` to `backend/.env` and set `DB_ENGINE=mysql` with your `DB_USER` and `DB_PASSWORD`.
3. Re-run `python manage.py migrate` and `python manage.py seed_civicmind`.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api` and `/media` to `http://127.0.0.1:8000`.

## Demo Credentials
| Role | Username | Password |
| --- | --- | --- |
| Citizen | `citizen1` | `Citizen@123` |
| Government Officer (Roads) | `officer.roads` | `Officer@123` |
| Government Officer (Water) | `officer.water` | `Officer@123` |
| Administrator | `admin` | `Admin@123` |
