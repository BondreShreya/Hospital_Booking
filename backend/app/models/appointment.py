from sqlalchemy import Column,Integer,String
from app.db.database import Base

    
class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True)
    doctor_id = Column(Integer)
    patient_id = Column(Integer)
    date = Column(String)
    time = Column(String)
    status = Column(String, default="booked")
    
    

    
    
    
