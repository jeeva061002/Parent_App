from pydantic import BaseModel
from typing import Optional
from datetime import date
from .models import HomeworkStatus

class HomeworkBase(BaseModel):
    subject_name: str
    title: str
    description: Optional[str] = None
    due_date: date
    status: HomeworkStatus = HomeworkStatus.PENDING

class HomeworkCreate(HomeworkBase):
    student_id: int

class HomeworkResponse(HomeworkBase):
    id: int
    student_id: int

    class Config:
        from_attributes = True
