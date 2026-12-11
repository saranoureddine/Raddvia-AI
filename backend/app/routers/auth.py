
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.tokens import create_access_token
from app.database.session import get_db
from app.schemas.auth import LoginRequest, LoginResponse, SignupRequest
from app.services.auth import (
    EmailAlreadyRegisteredError,
    InvalidCredentialsError,
    authenticate_user,
    register_user,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post("/signup", status_code=status.HTTP_201_CREATED)
def signup(user: SignupRequest, db: Session = Depends(get_db)):
    try:
        new_user = register_user(db, user)

    except EmailAlreadyRegisteredError:
        raise HTTPException(
            status_code=409,
            detail="Email is already registered.",
        )

    return {
        "id": new_user.id,
        "name": new_user.name,
        "email": new_user.email,
        "message": "Account created successfully.",
    }


@router.post("/login", response_model=LoginResponse)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    try:
        user = authenticate_user(db, credentials.email, credentials.password)
    except InvalidCredentialsError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from None

    return LoginResponse(access_token=create_access_token(user.id))
