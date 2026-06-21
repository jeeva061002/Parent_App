from sqlalchemy import Column, Integer, String, Date, Text, ForeignKey, Enum
from app.config.db import Base
import enum

class HomeworkStatus(str, enum.Enum):
    PENDING = "Pending"
    COMPLETED = "Completed"
    OVERDUE = "Overdue"

class Homework(Base):
    __tablename__ = "homework"
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"), nullable=False)
    subject_name = Column(String(100), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    due_date = Column(Date, nullable=False)
    status = Column(Enum(HomeworkStatus), default=HomeworkStatus.PENDING)
