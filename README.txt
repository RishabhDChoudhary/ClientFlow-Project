CLIENTFLOW FULL-STACK PROJECT

1) Create PostgreSQL database:
   CREATE DATABASE clientflow_db;

2) Backend:
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   copy .env.example .env
   edit .env and set your PostgreSQL password
   python run.py

3) Frontend:
   cd frontend
   npm install
   npm run dev

4) Open:
   Frontend: http://localhost:5173
   Backend health check: http://127.0.0.1:5000/api/health
