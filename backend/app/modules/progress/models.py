from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Date, Boolean, Text
from datetime import datetime
from app.config.db import Base

class StudentProgress(Base):
    __tablename__ = "student_progress"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    overall_progress = Column(Float)
    academic_score = Column(Float)
    co_curricular_score = Column(Float)
    behaviour_score = Column(Float)
    attendance_score = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)

class SubjectPerformance(Base):
    __tablename__ = "subject_performance"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))
    term = Column(String(50))
    marks = Column(Float)
    grade = Column(String(10))
    performance_status = Column(String(50)) # e.g. Excellent, Good, Average

class ProgressStrength(Base):
    __tablename__ = "progress_strengths"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    title = Column(String(100))
    description = Column(Text)

class ProgressWeakness(Base):
    __tablename__ = "progress_weaknesses"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    title = Column(String(100))
    description = Column(Text)

class ImprovementArea(Base):
    __tablename__ = "improvement_areas"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    title = Column(String(100))
    description = Column(Text)
    recommendation = Column(Text)

class ProgressTeacherComment(Base):
    __tablename__ = "progress_teacher_comments"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    teacher_name = Column(String(100))
    teacher_subject = Column(String(100))
    comment = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class CoCurricularActivity(Base):
    __tablename__ = "co_curricular_activities"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    activity_name = Column(String(100))
    category = Column(String(100)) # e.g. Sports, Music, Clubs
    achievement = Column(String(100)) # e.g. Winner, Participant
    status = Column(String(50))
    event_date = Column(Date)

class BehaviourReport(Base):
    __tablename__ = "behaviour_reports"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    discipline_rating = Column(Integer) # 1-100 or 1-5
    respect_rating = Column(Integer)
    responsibility_rating = Column(Integer)
    cooperation_rating = Column(Integer)
    punctuality_rating = Column(Integer)
    overall_rating = Column(String(50)) # Excellent, Good, Average
    remarks = Column(Text)

class ProgressNotification(Base):
    __tablename__ = "progress_notifications"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    title = Column(String(100))
    message = Column(Text)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
