from app.db.deps import get_db
from fastapi import FastAPI
from app.routes import auth
from app.db.database import engine, Base
from app.models.user import User
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from fastapi import Depends
from app.routes import doctor
from app.routes import appointment 


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth.router)
app.include_router(doctor.router)
app.include_router(appointment.router)


Base.metadata.create_all(bind=engine)


@app.get("/")
def Home():
    return {"message":"Hospital Booking API"}





        
        
        