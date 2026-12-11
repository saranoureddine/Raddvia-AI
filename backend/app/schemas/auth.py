
# BaseModel is used to define and validate API data
from pydantic import BaseModel, EmailStr, Field


# Data required when a new user signs up
class SignupRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8)


# Data required when a user logs in
class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1)


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# Data we can safely return to the frontend
class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
