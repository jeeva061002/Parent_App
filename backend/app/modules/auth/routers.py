from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.config.db import get_db
from app.modules.auth.schemas import SendOtpRequest, VerifyOtpRequest, VerifyOtpResponse, UserResponse
from app.modules.auth.services import AuthService, create_access_token
from app.modules.auth.models import Parent
from app.modules.attendance.models import Student

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/send-otp")
def send_otp(payload: SendOtpRequest, db: Session = Depends(get_db)):
    try:
        otp = AuthService.create_otp(db, payload.email)
        AuthService.send_email(payload.email, otp)
        return {
            "success": True,
            "message": "OTP sent successfully.",
            "testOtp": otp
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e) or "Failed to send OTP."
        )

@router.post("/verify-otp", response_model=VerifyOtpResponse)
def verify_otp(payload: VerifyOtpRequest, db: Session = Depends(get_db)):
    is_valid = AuthService.verify_otp(db, payload.email, payload.otp)
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired OTP. Please try again."
        )

    parent = db.query(Parent).filter(Parent.email == payload.email).first()
    if not parent:
        parent = Parent(name=payload.name, email=payload.email)
        db.add(parent)
        db.commit()
        db.refresh(parent)

        # Developer Experience: Dynamically link the seeded student to the newly created parent
        student = db.query(Student).first()
        if student:
            student.parent_id = parent.parent_id
            db.commit()

    token_data = {"sub": parent.email, "parent_id": parent.parent_id}
    access_token = create_access_token(token_data)

    return VerifyOtpResponse(
        success=True,
        token=access_token,
        user=UserResponse(
            id=parent.parent_id,
            name=parent.name or payload.name,
            email=parent.email
        )
    )
