from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Date, Boolean, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.config.db import Base

class Subject(Base):
    __tablename__ = "subjects"

    subject_id = Column(Integer, primary_key=True, index=True)
    subject_name = Column(String(100), nullable=False)
    subject_code = Column(String(50), nullable=False)
    teacher_name = Column(String(100))
    teacher_id = Column(Integer)

class StudentSubject(Base):
    __tablename__ = "student_subjects"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))

class Exam(Base):
    __tablename__ = "exams"

    exam_id = Column(Integer, primary_key=True, index=True)
    exam_name = Column(String(100), nullable=False)
    exam_type = Column(String(50)) # e.g., 'Unit Test', 'Quarterly'
    term = Column(String(50))
    academic_year = Column(String(20))
    start_date = Column(Date)
    end_date = Column(Date)
    status = Column(String(50), default="Scheduled") # Scheduled, Completed, Published

class Mark(Base):
    __tablename__ = "marks"

    mark_id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))
    exam_id = Column(Integer, ForeignKey("exams.exam_id"))
    max_marks = Column(Float, default=100.0)
    obtained_marks = Column(Float)
    grade = Column(String(10))
    remarks = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)

class RankHistory(Base):
    __tablename__ = "rank_history"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    exam_id = Column(Integer, ForeignKey("exams.exam_id"))
    class_rank = Column(Integer)
    school_rank = Column(Integer)
    percentage = Column(Float)

class PerformanceAnalysis(Base):
    __tablename__ = "performance_analysis"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    strength_subject = Column(String(100))
    weak_subject = Column(String(100))
    average_percentage = Column(Float)
    teacher_comment = Column(Text)
    improvement_area = Column(Text)

class TeacherComment(Base):
    __tablename__ = "teacher_comments"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    teacher_name = Column(String(100))
    comment = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class StudyMaterial(Base):
    __tablename__ = "study_materials"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))
    title = Column(String(200), nullable=False)
    description = Column(Text)
    file_url = Column(String(500))
    uploaded_by = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)

class ReportCard(Base):
    __tablename__ = "report_cards"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    exam_id = Column(Integer, ForeignKey("exams.exam_id"))
    pdf_url = Column(String(500))
    generated_at = Column(DateTime, default=datetime.utcnow)

class AcademicNotification(Base):
    __tablename__ = "academic_notifications"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    title = Column(String(200))
    message = Column(Text)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class ExamSubject(Base):
    __tablename__ = "exam_subjects"

    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("exams.exam_id"))
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))
    exam_date = Column(Date)
    start_time = Column(String(20))
    end_time = Column(String(20))
    max_marks = Column(Float)
    pass_marks = Column(Float)

class ExamTimetable(Base):
    __tablename__ = "exam_timetable"

    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("exams.exam_id"))
    subject_id = Column(Integer, ForeignKey("subjects.subject_id"))
    room_number = Column(String(50))
    exam_date = Column(Date)
    start_time = Column(String(20))
    end_time = Column(String(20))

class GradeMaster(Base):
    __tablename__ = "grade_master"

    id = Column(Integer, primary_key=True, index=True)
    grade = Column(String(10), unique=True)
    min_mark = Column(Float)
    max_mark = Column(Float)
    color = Column(String(50))
