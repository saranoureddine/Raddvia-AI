from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.auth import SignupRequest
from app.core.security import hash_password, verify_password


class EmailAlreadyRegisteredError(Exception):
    pass


def register_user(db: Session, data: SignupRequest) -> User:
    # 1. Normalize the email address
    email = str(data.email).strip().lower()

    # 2. Check if email is already registered
    existing_user = db.scalar(
        select(User).where(User.email == email)
    )

    if existing_user is not None:
        raise EmailAlreadyRegisteredError(
            "Email is already registered."
        )

    # 3. Create the user object
    new_user = User(
        name=data.name.strip(),
        email=email,
        password_hash=hash_password(data.password),
    )

    # 4. Save it to the database
    db.add(new_user)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()

        # Another request may have registered the same email
        if db.scalar(select(User).where(User.email == email)):
            raise EmailAlreadyRegisteredError(
                "Email is already registered."
            ) from None

        raise

    # 5. Load the generated ID and other database values
    db.refresh(new_user)

    return new_user


class InvalidCredentialsError(Exception):
    pass


def authenticate_user(db: Session, email: str, password: str) -> User:
    email = email.strip().lower()
    user = db.scalar(select(User).where(User.email == email))

    if user is None or not verify_password(password, user.password_hash):
        raise InvalidCredentialsError()

    return user
