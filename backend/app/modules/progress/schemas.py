from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime

class StudentProgressSchema(BaseModel):
    id: int
    student_id: int
    overall_progress: float
    academic_score: float
    co_curricular_score: float
    behaviour_score: float
    attendance_score: float
    created_at: datetime

    class Config:
        from_attributes = True

class SubjectPerformanceSchema(BaseModel):
    id: int
    student_id: int
    subject_id: int
    term: str
    marks: float
    grade: str
    performance_status: str
    subject_name: Optional[str] = None # Added via join

    class Config:
        from_attributes = True

class ProgressStrengthSchema(BaseModel):
    id: int
    student_id: int
    title: str
    description: Optional[str] = None

    class Config:
        from_attributes = True

class ProgressWeaknessSchema(BaseModel):
    id: int
    student_id: int
    title: str
    description: Optional[str] = None

    class Config:
        from_attributes = True

class ImprovementAreaSchema(BaseModel):
    id: int
    student_id: int
    title: str
    description: Optional[str] = None
    recommendation: Optional[str] = None

    class Config:
        from_attributes = True

class ProgressTeacherCommentSchema(BaseModel):
    id: int
    student_id: int
    teacher_name: str
    teacher_subject: str
    comment: str
    created_at: datetime

    class Config:
        from_attributes = True

class CoCurricularActivitySchema(BaseModel):
    id: int
    student_id: int
    activity_name: str
    category: str
    achievement: Optional[str] = None
    status: str
    event_date: Optional[date] = None

    class Config:
        from_attributes = True

class BehaviourReportSchema(BaseModel):
    id: int
    student_id: int
    discipline_rating: int
    respect_rating: int
    responsibility_rating: int
    cooperation_rating: int
    punctuality_rating: int
    overall_rating: str
    remarks: Optional[str] = None

    class Config:
        from_attributes = True

class ProgressNotificationSchema(BaseModel):
    id: int
    student_id: int
    title: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True
