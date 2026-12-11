# Import Path to work with file and folder locations
from pathlib import Path

# Import create_engine to connect Python to the database
from sqlalchemy import create_engine

# Import DeclarativeBase to create a base class for database models
from sqlalchemy.orm import DeclarativeBase


# Find the backend folder
# __file__ = the current Python file
# resolve() = get its full path
# parents[2] = go up 3 folder levels
BACKEND_DIR = Path(__file__).resolve().parents[2]


# Set the location of our SQLite database file
# The database will be stored as backend/raddvia.db
DATABASE_URL = f"sqlite:///{(BACKEND_DIR / 'raddvia.db').as_posix()}"


# Create the database engine
# The engine allows SQLAlchemy to communicate with the database
engine = create_engine(DATABASE_URL)


# Create the parent class for all database models
# Our models, such as User, will inherit from Base
class Base(DeclarativeBase):
    pass  # No additional code is needed here