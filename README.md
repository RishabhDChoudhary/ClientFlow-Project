🚀 ClientFlow – Full Stack Business Management App

ClientFlow is a full-stack web application designed to help freelancers, agencies, and consultants efficiently manage clients, projects, and tasks in one place.

📌 Project Overview

ClientFlow provides a centralized platform to:

Manage client information
Track projects and their progress
Organize tasks with statuses
View business insights through a dashboard
Use an AI-powered chatbot assistant (Groq integration)
🛠️ Tech Stack
Frontend
React (Vite)
Bootstrap 5
React Router
Backend
Flask (Python)
Flask-JWT-Extended (Authentication)
Flask-CORS
Database
PostgreSQL
SQLAlchemy ORM
AI Integration
Groq API (LLM chatbot)
✨ Features
🔐 Authentication
User Signup & Login
JWT-based authentication
Protected routes
👥 Client Management
Add, edit, delete clients
Store business details
Industry categorization
📁 Project Management
Create projects linked to clients
Track status (Planning, Active, Completed)
Budget and deadlines
✅ Task Management
Create tasks under projects
Track progress (To-do, In-progress, Done)
📊 Dashboard
Total clients
Total projects
Pending tasks
Completed tasks
🤖 AI Chatbot (Groq)
Business assistant
Suggest workflows
Generate client messages
Help with productivity
🏗️ Project Structure
clientflow_fullstack/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── __init__.py
│   ├── .env
│   ├── requirements.txt
│   └── run.py
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/clientflow.git
cd clientflow
🔧 Backend Setup (Flask)
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
Create .env file
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/clientflow_db
JWT_SECRET_KEY=your_secret_key
GROQ_API_KEY=your_groq_api_key
PORT=5000
Run Backend
python run.py

Backend will run on:

http://127.0.0.1:5000
💻 Frontend Setup (React)
cd frontend
npm install
npm run dev

Frontend will run on:

http://localhost:5173
🗄️ Database Setup (PostgreSQL)

Create database:

CREATE DATABASE clientflow_db;

Tables will be created automatically when backend runs.

🔗 API Endpoints
Feature	Endpoint
Auth	/api/auth
Clients	/api/clients
Projects	/api/projects
Tasks	/api/tasks
Dashboard	/api/dashboard
Chatbot	/api/chat
🧠 AI Chatbot (Groq Integration)
Uses Groq LLM API
Helps with:
Task prioritization
Client communication
Workflow suggestions
Secured via backend (API key not exposed)
📸 Screens (Add later)

You can add screenshots here:

/screenshots/home.png
/screenshots/dashboard.png
/screenshots/clients.png
/screenshots/chatbot.png
🚀 Future Enhancements
📊 Charts & analytics dashboard
📩 Email notifications
👥 Team collaboration
📁 File uploads
🌐 Deployment (AWS / Render / Vercel)
🙌 Author

Rishabh
Full Stack Developer | Product Marketing Enthusiast

⭐ Acknowledgements
Flask & React communities
Groq AI platform
Bootstrap UI
📌 Final Note

This project demonstrates:

Full-stack development
REST API design
Database integration
Authentication & security
AI feature integration
