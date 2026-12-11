# Raddvia AI

**An intelligent email management assistant built with React and FastAPI.**

Raddvia AI is a full-stack SaaS project designed to simplify email management through intelligent prioritization, response tracking, and AI-assisted workflows.

The application is currently under active development.

## Features

### Implemented
- Responsive React interface with landing, signup, and login pages
- FastAPI REST backend
- User registration and authentication endpoints
- SQLite database integration using SQLAlchemy
- Password hashing and verification
- Duplicate email detection
- JWT access token generation
- Frontend-to-backend API integration

### In Progress
- Reusable form validation and error feedback
- Secure browser session management
- Protected routes and dashboard

### Planned
- Gmail and Outlook integration
- Multi-account email management
- AI-assisted email replies
- Important and urgent email classification
- Waiting-for-reply tracking
- Follow-up reminders and notifications
- Subscription and billing features

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI, Pydantic |
| Database | SQLite, SQLAlchemy |
| Authentication | Password hashing, JWT |
| Version Control | Git, GitHub |

## Project Structure

- `frontend/` — React user interface, components, API services, and validation
- `backend/app/routers/` — FastAPI endpoints
- `backend/app/schemas/` — Request and response validation
- `backend/app/services/` — Business logic
- `backend/app/models/` — Database models
- `backend/app/database/` — Database configuration and sessions
- `backend/app/core/` — Security and token utilities
- `docs/` — Project documentation and development notes

## Getting Started

### Requirements

- Python 3.12
- Node.js and npm
- Git

### Backend Setup

From the project root, open a terminal:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Create `backend/.env` with your own randomly generated secret:

```dotenv
JWT_SECRET_KEY=your_secure_generated_secret
```

Initialize the local database:

```powershell
.\.venv\Scripts\python.exe create_tables.py
```

Start FastAPI:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --reload
```

API documentation: `http://127.0.0.1:8000/docs`

### Frontend Setup

Open a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Optionally configure `VITE_API_URL` to point to your backend API.

## Security

- Passwords are stored as salted hashes, never plaintext.
- Backend requests are validated using Pydantic.
- Environment secrets and local databases are excluded from Git.
- Authentication security is still being developed.

**This project is not production-ready.** Secure browser sessions, token verification on protected endpoints, rate limiting, and additional production safeguards must be completed before deployment.

## Development Roadmap

1. Complete and test authentication.
2. Implement authenticated sessions and protected dashboard routes.
3. Build the application dashboard.
4. Integrate Gmail and Outlook.
5. Add intelligent email classification and AI assistance.
6. Implement reminders and notification workflows.
7. Add production security, monitoring, and deployment infrastructure.

## Project Status

**Active Development**

## License

No open-source license has been assigned.

---

Raddvia AI — Smarter email management, powered by AI.