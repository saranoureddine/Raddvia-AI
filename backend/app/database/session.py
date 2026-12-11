
from collections.abc import Generator

from sqlalchemy.orm import Session
from app.database.base import engine


def get_db() -> Generator[Session, None, None]:
    with Session(engine) as db:
        yield db

# Think of a session as the object that lets Python communicate with the database.

# Through it, we can search, insert, update, and delete records.

# with Session(engine) also ensures the session is closed when we're finished using it. 

# yield db makes the session available to our FastAPI endpoint.