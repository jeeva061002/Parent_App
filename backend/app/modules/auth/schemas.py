from pydantic import BaseModel, EmailStr
from typing import Optional

class SendOtpRequest(BaseModel):
    email: EmailStr

class VerifyOtpRequest(BaseModel):
    name: str
    email: EmailStr
    otp: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True

class VerifyOtpResponse(BaseModel):
    success: bool
    token: str
    user: UserResponse
