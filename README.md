# OCEP — Objective Consistency Evaluation Platform

A full-stack AI-powered learning analytics web app.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + Sequelize
- **Database**: MySQL
- **AI Service**: Python FastAPI + TextBlob

## Quick Start

### 1. Database Setup
```bash
mysql -u root -p < backend/config/init.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env     # Edit with your MySQL credentials
npm install
npm run dev
```

### 3. AI Service
```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m textblob.download_corpora  # one-time
uvicorn app.main:app --reload --port 8000
```

### 4. Frontend
```bash
cd frontend
cp .env.example .env     # Set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

App runs at: http://localhost:5173

## Default Ports
| Service    | Port  |
|-----------|-------|
| Frontend  | 5173  |
| Backend   | 5000  |
| AI Service | 8000  |

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/goals | Get my goals |
| POST | /api/goals | Create goal |
| GET | /api/study-plans | Get study plans |
| POST | /api/reflections | Submit reflection (triggers AI) |
| GET | /api/analytics/dashboard | Dashboard data |
| POST | /api/objectives | Faculty: create objective |
| GET | /api/users | Admin: list users |

## User Roles
- **Student**: Goals, Study Plans, Tasks, Reflections, Analytics
- **Faculty**: Course Objectives, Assessments
- **Admin**: All of the above + User Management
