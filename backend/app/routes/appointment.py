from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel  # Add this
from sqlalchemy.orm import Session 
from app.db.deps import get_db, get_current_user
from app.models.appointment import Appointment
from app.models.user import User

router = APIRouter(prefix="/appointments", tags=["appointments"])  

class AppointmentCreate(BaseModel):  
    doctor_id: int
    date: str
    time: str

@router.post("/")  
def book_appointment(
    appointment: AppointmentCreate, 
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Check if doctor exists
    doctor = db.query(User).filter(User.id == appointment.doctor_id, User.role == "doctor").first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    new_appointment = Appointment(
        doctor_id=appointment.doctor_id,
        patient_id=current_user.id,
        date=appointment.date,
        time=appointment.time,
        status="pending"
    )
    
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    
    return {"message": "Appointment Booked Successfully", "id": new_appointment.id}



@router.get("/")
def get_appointments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    appointments = db.query(Appointment).filter(
        Appointment.patient_id == current_user.id
    ).all()

    result = []
    for a in appointments:
        doctor = db.query(User).filter(User.id == a.doctor_id).first()
        print("DOCTOR:", doctor)  # 👈 ADD THIS
        result.append({
            "id": a.id,
            "doctor": doctor.name,
            "date": a.date,
            "time": a.time,
            "status": a.status
        })

    return result