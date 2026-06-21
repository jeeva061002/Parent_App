from sqlalchemy.orm import Session
from app.modules.attendance.models import Notification
from .schemas import NotificationCreate

class NotificationService:
    def __init__(self, db: Session):
        self.db = db

    def get_notifications_by_student(self, student_id: int):
        return self.db.query(Notification).filter(Notification.student_id == student_id).order_by(Notification.created_at.desc()).all()

    def create_notification(self, notif: NotificationCreate):
        db_notif = Notification(**notif.model_dump())
        self.db.add(db_notif)
        self.db.commit()
        self.db.refresh(db_notif)
        return db_notif

    def mark_as_read(self, notification_id: int):
        notif = self.db.query(Notification).filter(Notification.id == notification_id).first()
        if notif:
            notif.is_read = True
            self.db.commit()
            self.db.refresh(notif)
        return notif
