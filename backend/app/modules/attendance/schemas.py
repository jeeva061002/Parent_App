from pydantic import BaseModel
from datetime import date, time, datetime
from typing import Optional, List

class MarkAttendanceRequest(BaseModel):
    student_id: int
    date: date
    status: str
    check_in_time: Optional[time] = None
    check_out_time: Optional[time] = None
    marked_by: str

class DailyAttendanceResponse(BaseModel):
    attendance_id: int
    student_id: int
    date: date
    status: str
    check_in_time: Optional[time] = None
    check_out_time: Optional[time] = None
    marked_by: str

    class Config:
        from_attributes = True

class MonthlyStatsResponse(BaseModel):
    percentage: float
    total_days: int
    present_days: int
    absent_days: int
    leave_days: int
    late_days: int

class SubjectStatsItem(BaseModel):
    subject_id: str
    subject_name: str
    present_count: int
    total_count: int
    percentage: float

class SubjectwiseStatsResponse(BaseModel):
    subjects: List[SubjectStatsItem]

class ApplyLeaveRequest(BaseModel):
    student_id: int
    from_date: date
    to_date: date
    reason: str
    attachment_url: Optional[str] = None

class LeaveHistoryResponse(BaseModel):
    leave_id: int
    student_id: int
    parent_id: int
    from_date: date
    to_date: date
    reason: str
    attachment_url: Optional[str] = None
    status: str

    class Config:
        from_attributes = True

class LateHistoryResponse(BaseModel):
    id: int
    student_id: int
    date: date
    arrival_time: time

    class Config:
        from_attributes = True

class NotificationResponse(BaseModel):
    id: int
    parent_id: int
    student_id: Optional[int] = None
    module: str
    title: str
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True
