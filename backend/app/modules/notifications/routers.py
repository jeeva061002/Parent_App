from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.config.db import get_db
from .schemas import NotificationResponse, NotificationCreate
from .services import NotificationService

router = APIRouter(prefix="/notifications", tags=["Notifications"])

@router.get("/{student_id}", response_model=List[NotificationResponse])
def get_student_notifications(student_id: int, db: Session = Depends(get_db)):
    service = NotificationService(db)
    return service.get_notifications_by_student(student_id)

@router.post("/", response_model=NotificationResponse)
def create_notification(notif: NotificationCreate, db: Session = Depends(get_db)):
    service = NotificationService(db)
    return service.create_notification(notif)

@router.put("/{notification_id}/read", response_model=NotificationResponse)
def mark_notification_read(notification_id: int, db: Session = Depends(get_db)):
    service = NotificationService(db)
    return service.mark_as_read(notification_id)
