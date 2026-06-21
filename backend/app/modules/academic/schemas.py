from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime

class SubjectSchema(BaseModel):
    subject_id: int
    subject_name: str
    subject_code: str
    teacher_name: Optional[str] = None
    teacher_id: Optional[int] = None

    class Config:
        orm_mode = True
        from_attributes = True

class ExamSchema(BaseModel):
    exam_id: int
    exam_name: str
    exam_type: Optional[str] = None
    term: Optional[str] = None
    academic_year: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    status: Optional[str] = "Scheduled"

    class Config:
        from_attributes = True

class MarkSchema(BaseModel):
    mark_id: int
    student_id: int
    subject_id: int
    exam_id: int
    max_marks: float
    obtained_marks: float
    grade: Optional[str] = None
    remarks: Optional[str] = None
    created_at: datetime
    
    # Include relational data for easy frontend rendering
    subject_name: Optional[str] = None
    exam_name: Optional[str] = None

    class Config:
        from_attributes = True

class RankHistorySchema(BaseModel):
    id: int
    student_id: int
    exam_id: int
    class_rank: Optional[int] = None
    school_rank: Optional[int] = None
    percentage: Optional[float] = None
    exam_name: Optional[str] = None

    class Config:
        from_attributes = True

class PerformanceAnalysisSchema(BaseModel):
    id: int
    student_id: int
    strength_subject: Optional[str] = None
    weak_subject: Optional[str] = None
    average_percentage: Optional[float] = None
    teacher_comment: Optional[str] = None
    improvement_area: Optional[str] = None

    class Config:
        from_attributes = True

class TeacherCommentSchema(BaseModel):
    id: int
    student_id: int
    teacher_name: Optional[str] = None
    comment: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class StudyMaterialSchema(BaseModel):
    id: int
    subject_id: int
    title: str
    description: Optional[str] = None
    file_url: Optional[str] = None
    uploaded_by: Optional[str] = None
    created_at: datetime
    subject_name: Optional[str] = None

    class Config:
        from_attributes = True

class ReportCardSchema(BaseModel):
    id: int
    student_id: int
    exam_id: int
    pdf_url: Optional[str] = None
    generated_at: datetime
    exam_name: Optional[str] = None

    class Config:
        from_attributes = True

class AcademicNotificationSchema(BaseModel):
    id: int
    student_id: int
    title: Optional[str] = None
    message: Optional[str] = None
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True

class TimetableSchema(BaseModel):
    subject: str
    date: str
    start_time: str
    end_time: str
    room_number: str

class AnalyticsSchema(BaseModel):
    overall_percentage: float
    highest_subject: str
    lowest_subject: str
    average_marks: float
    attendance_percentage: float
    rank: int
    improvement_percentage: float
    weak_subject: str
    strong_subject: str
    top_subject: str
