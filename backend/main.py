
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import home, emails, auth

app = FastAPI(title="Raddvia AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(home.router)
app.include_router(emails.router)
app.include_router(auth.router)
