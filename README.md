# Wizkid Research Assistant

This repository contains a minimal scaffold for Wizkid, a citation-first research engine.

## Running locally

### Backend
```
python -m venv .venv && source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
```

### Frontend
```
cd frontend
npm install
npm run dev
```

The frontend expects the API at `http://localhost:8000/ask` and will stream tokens and citation events.
