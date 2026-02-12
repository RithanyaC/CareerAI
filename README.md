# AI-Powered Career Guidance System

## Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (ensure service is running)

## Setup & Run

### 1. Machine Learning Engine (Python)
Navigate to `ml_engine/` and install dependencies:
```bash
cd ml_engine
pip install -r requirements.txt
```

Generate data and train models (First time only):
```bash
python ml/run_pipeline.py
```

Start the ML Microservice:
```bash
python app.py
```
*Runs on port 5001*

### 2. Backend (Node.js)
Navigate to `backend/` and install dependencies:
```bash
cd backend
npm install
```

Start the Backend Server:
```bash
npm start
```
*Runs on port 5000*
*Ensure PostgreSQL is running and credentials in `.env` are correct.*

### 3. Frontend (Next.js)
Navigate to `frontend/` and install dependencies:
```bash
cd frontend
npm install
```

Start the Frontend Development Server:
```bash
npm run dev
```
*Runs on port 3000*
*Open [http://localhost:3000](http://localhost:3000) in your browser.*

## Architecture
- **Frontend**: Next.js (Port 3000) -> Calls Backend API
- **Backend**: Node.js/Express (Port 5000) -> Calls ML Engine
- **ML Engine**: Python/Flask (Port 5001) -> Uses Scikit-Learn models

## Databases
- **PostgreSQL**: Stores user data and history (Backend)
- **Pickle files**: Stores trained ML models (ML Engine)
