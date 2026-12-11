
from sqlalchemy import inspect

from app.database.base import Base, engine
from app.models import user


Base.metadata.create_all(bind=engine)

print("Created database tables:")
print(inspect(engine).get_table_names())
