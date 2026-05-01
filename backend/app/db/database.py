# Import required SQLAlchemy modules
from sqlalchemy import create_engine              # Used to connect to the database
from sqlalchemy.ext.declarative import declarative_base  # Base class for models (tables)
from sqlalchemy.orm import sessionmaker           # Used to create database sessions

# Database connection URL
# Format: postgresql://username:password@host/database_name
DATABASE_URL = "postgresql://postgres:1234@localhost/hospital_db"

# Create the database engine
# Engine is the core interface to communicate with the database
engine = create_engine(DATABASE_URL)

# Create a SessionLocal class
# Each instance of SessionLocal will be a database session
# A session is used to interact (read/write) with the database
SessionLocal = sessionmaker(bind=engine)

# Base class for all database models (tables)
# Every model (User, Appointment, etc.) will inherit from this
Base = declarative_base()