from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.deps import get_db
from app.models.user import User
from sqlalchemy import and_

router = APIRouter()

@router.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):
    return db.query(User).filter(
        and_(
            User.role == "doctor",
            User.specialization != None
            )
        ).all()
   
