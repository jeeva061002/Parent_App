import random
from datetime import datetime, timedelta
from jose import jwt
from sqlalchemy.orm import Session
import resend

from app.config.env import settings
from app.modules.auth.models import Parent, OtpCode

SECRET_KEY = settings.JWT_SECRET
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

class AuthService:
    @staticmethod
    def generate_otp() -> str:
        return f"{random.randint(100000, 999999)}"

    @staticmethod
    def send_email(to_email: str, otp: str):
        api_key = settings.RESEND_API_KEY
        if not api_key or api_key == "YOUR_RESEND_API_KEY":
            print("----------------------------------------------------", flush=True)
            print(f"[WARNING] MOCK EMAIL SEND (No valid Resend API Key provided)", flush=True)
            print(f"To: {to_email}", flush=True)
            print(f"Subject: Your OTP Verification Code", flush=True)
            print(f"Body: Your OTP is: {otp}", flush=True)
            print("----------------------------------------------------", flush=True)
            return

        resend.api_key = api_key
        try:
            resend.Emails.send({
                "from": settings.FROM_EMAIL,
                "to": to_email,
                "subject": "Your OTP Verification Code",
                "text": f"Your OTP is: {otp}\n\nThis OTP expires in 5 minutes.\n\nIf you did not request this code, please ignore this email.",
                "html": f"""
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb;">
                  <h2 style="color: #111827; margin-bottom: 8px; font-size: 22px;">Verification Code</h2>
                  <p style="color: #6b7280; margin-bottom: 24px; font-size: 15px;">Use the code below to verify your email address.</p>
                  <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 24px;">
                    <span style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #111827;">{otp}</span>
                  </div>
                  <p style="color: #9ca3af; font-size: 13px; margin-bottom: 4px;">This code expires in <strong>5 minutes</strong>.</p>
                  <p style="color: #9ca3af; font-size: 13px;">If you did not request this code, please ignore this email.</p>
                </div>
                """
            })
            print(f"Email sent successfully to {to_email}", flush=True)
        except Exception as e:
            print(f"\n[ERROR] Resend API Error: {str(e)}", flush=True)
            print("----------------------------------------------------", flush=True)
            print(f"[WARNING] MOCK EMAIL FALLBACK (Because Resend rejected the email)", flush=True)
            print(f"To: {to_email}", flush=True)
            print(f"Subject: Your OTP Verification Code", flush=True)
            print(f"Body: Your OTP is: {otp}", flush=True)
            print(f"Reason: Resend is in test mode and only allows sending to your verified email address.", flush=True)
            print("----------------------------------------------------\n", flush=True)

    @staticmethod
    def create_otp(db: Session, email: str) -> str:
        db.query(OtpCode).filter(OtpCode.email == email).delete()
        otp = AuthService.generate_otp()
        expires_at = datetime.utcnow() + timedelta(minutes=5)
        db_otp = OtpCode(email=email, otp=otp, expires_at=expires_at)
        db.add(db_otp)
        db.commit()
        return otp

    @staticmethod
    def verify_otp(db: Session, email: str, otp: str) -> bool:
        db_otp = db.query(OtpCode).filter(
            OtpCode.email == email,
            OtpCode.otp == otp,
            OtpCode.expires_at > datetime.utcnow()
        ).first()
        if not db_otp:
            return False
        db.delete(db_otp)
        db.commit()
        return True
