from typing import Optional

from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    role: str  
    specialization: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str