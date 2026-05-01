from sqlalchemy import Column,Integer,String
from app.db.database import Base

class User(Base):
    __tablename__= "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True)
    password = Column(String)
    role = Column(String)
    specialization = Column(String, nullable=True)
    
class Availability(Base):
    __tablename__ = "availability"

    id = Column(Integer, primary_key=True)
    doctor_id = Column(Integer)
    date = Column(String)
    time = Column(String)
    

    

    
    
    
