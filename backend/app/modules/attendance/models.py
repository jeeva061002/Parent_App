from sqlalchemy import Column, Integer, String, Date, Time, TIMESTAMP, ForeignKey, func, Boolean
from sqlalchemy.orm import relationship
from app.config.db import Base
from app.modules.auth.models import Parent # Ensure Parent is imported to resolve relationship

class Student(Base):
    __tablename__ = "students"

    student_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    admission_no = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    class_name = Column("class", String(20), nullable=False)
    section = Column(String(10), nullable=False)
    roll_no = Column(Integer, nullable=False)
    parent_id = Column(Integer, ForeignKey("parents.parent_id", ondelete="CASCADE"), nullable=False)

    parent = relationship("Parent", backref="students")

class Attendance(Base):
    __tablename__ = "attendance"

    attendance_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    student_id = Column(Integer, ForeignKey("students.student_id", ondelete="CASCADE"), nullable=False)
    date = Column(Date, index=True, nullable=False)
    status = Column(String(20), nullable=False)  # 'Present', 'Absent', 'Late'
    check_in_time = Column(Time, nullable=True)
    check_out_time = Column(Time, nullable=True)
    marked_by = Column(String(100), nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())

    student = relationship("Student", backref="daily_attendance")

class SubjectAttendance(Base):
    __tablename__ = "subject_attendance"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    student_id = Column(Integer, ForeignKey("students.student_id", ondelete="CASCADE"), nullable=False)
    subject_id = Column(String(50), nullable=False)
    subject_name = Column(String(100), nullable=False)
    date = Column(Date, index=True, nullable=False)
    status = Column(String(20), nullable=False)  # 'Present', 'Absent'

    student = relationship("Student", backref="subject_attendance")

class LeaveRequest(Base):
    __tablename__ = "leave_requests"

    leave_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    student_id = Column(Integer, ForeignKey("students.student_id", ondelete="CASCADE"), nullable=False)
    parent_id = Column(Integer, ForeignKey("parents.parent_id", ondelete="CASCADE"), nullable=False)
    from_date = Column(Date, nullable=False)
    to_date = Column(Date, nullable=False)
    reason = Column(String(255), nullable=False)
    attachment_url = Column(String(255), nullable=True)
    status = Column(String(20), nullable=False, default="Pending")  # 'Pending', 'Approved', 'Rejected'
    approved_by = Column(String(100), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    student = relationship("Student", backref="leaves")
    parent = relationship("Parent", backref="leave_requests")

class LateHistory(Base):
    __tablename__ = "late_history"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    student_id = Column(Integer, ForeignKey("students.student_id", ondelete="CASCADE"), nullable=False)
    date = Column(Date, index=True, nullable=False)
    arrival_time = Column(Time, nullable=False)

    student = relationship("Student", backref="lates")

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    parent_id = Column(Integer, ForeignKey("parents.parent_id", ondelete="CASCADE"), nullable=False)
    student_id = Column(Integer, ForeignKey("students.student_id", ondelete="CASCADE"), nullable=True)
    module = Column(String(50), nullable=False)  # 'Attendance', 'Homework', 'Fees', 'Academics', 'Transport', 'Leave', 'Announcements'
    title = Column(String(100), nullable=False)
    message = Column(String(255), nullable=False)
    is_read = Column(Boolean, default=False, nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())

    parent = relationship("Parent", backref="notifications")
    student = relationship("Student", backref="notifications")
