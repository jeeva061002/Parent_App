from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class NotificationBase(BaseModel):
    module: str
    title: str
    message: str

class NotificationCreate(NotificationBase):
    parent_id: int
    student_id: Optional[int] = None

class NotificationResponse(NotificationBase):
    id: int
    parent_id: int
    student_id: Optional[int]
    created_at: datetime
    is_read: bool

    class Config:
        from_attributes = True
