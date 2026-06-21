from fastapi import APIRouter, Depends, HTTPException, Header, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.config.db import get_db
from app.modules.attendance.schemas import (
    MarkAttendanceRequest, DailyAttendanceResponse, MonthlyStatsResponse,
    SubjectwiseStatsResponse, LeaveHistoryResponse, LateHistoryResponse,
    ApplyLeaveRequest, NotificationResponse
)
from app.modules.attendance.services import AttendanceService
from app.modules.attendance.models import Student
from jose import jwt
from app.config.env import settings

router = APIRouter(tags=["Attendance"])

def get_current_parent_id(authorization: str = Header(None), db: Session = Depends(get_db)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authentication token")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=["HS256"])
        parent_id = payload.get("parent_id")
        if not parent_id:
            raise HTTPException(status_code=401, detail="Invalid token claims")
        return parent_id
    except Exception:
        raise HTTPException(status_code=401, detail="Token is expired or invalid")

@router.post("/attendance/mark", response_model=DailyAttendanceResponse)
def mark_attendance(payload: MarkAttendanceRequest, db: Session = Depends(get_db)):
    try:
        return AttendanceService.mark_attendance(db, payload)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/attendance/today/{student_id}", response_model=Optional[DailyAttendanceResponse])
def get_today_attendance(student_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to view this student's records")
    return AttendanceService.get_today_attendance(db, student_id)

@router.get("/attendance/monthly/{student_id}", response_model=MonthlyStatsResponse)
def get_monthly_stats(student_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to view this student's records")
    return AttendanceService.get_monthly_stats(db, student_id)

@router.get("/attendance/subjectwise/{student_id}", response_model=SubjectwiseStatsResponse)
def get_subjectwise_stats(student_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to view this student's records")
    return AttendanceService.get_subjectwise_stats(db, student_id)

@router.post("/leave/apply", response_model=LeaveHistoryResponse)
def apply_leave(payload: ApplyLeaveRequest, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == payload.student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to apply leave for this student")
    try:
        return AttendanceService.apply_leave(db, payload, current_parent_id)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/leave/history/{student_id}", response_model=List[LeaveHistoryResponse])
def get_leave_history(student_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to view this student's records")
    return AttendanceService.get_leave_history(db, student_id)

@router.get("/late/history/{student_id}", response_model=List[LateHistoryResponse])
def get_late_history(student_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    student = db.query(Student).filter(Student.student_id == student_id, Student.parent_id == current_parent_id).first()
    if not student:
        raise HTTPException(status_code=403, detail="Not authorized to view this student's records")
    return AttendanceService.get_late_history(db, student_id)

@router.get("/notifications", response_model=List[NotificationResponse])
def get_notifications(db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    return AttendanceService.get_notifications(db, current_parent_id)

@router.post("/notifications/{notification_id}/read", response_model=NotificationResponse)
def mark_notification_read(notification_id: int, db: Session = Depends(get_db), current_parent_id: int = Depends(get_current_parent_id)):
    notif = AttendanceService.mark_notification_read(db, current_parent_id, notification_id)
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")
    return notif
