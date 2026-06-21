import sys
import os
from datetime import date, timedelta

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from app.config.db import SessionLocal, engine
from app.modules.academic.models import Base, ExamTimetable, GradeMaster, Exam, Subject

Base.metadata.create_all(bind=engine)
db = SessionLocal()

def seed_academic_exams():
    print("Seeding Exam Timetable & Grades...")
    
    # 1. GradeMaster
    if not db.query(GradeMaster).first():
        grades = [
            {"grade": "A+", "min_mark": 90, "max_mark": 100, "color": "Green"},
            {"grade": "A", "min_mark": 80, "max_mark": 89.9, "color": "Blue"},
            {"grade": "B", "min_mark": 70, "max_mark": 79.9, "color": "Orange"},
            {"grade": "C", "min_mark": 60, "max_mark": 69.9, "color": "Yellow"},
            {"grade": "D", "min_mark": 0, "max_mark": 59.9, "color": "Red"}
        ]
        for g in grades:
            db.add(GradeMaster(**g))
    
    # 2. ExamTimetable
    exam = db.query(Exam).first()
    subjects = db.query(Subject).all()
    
    if exam and subjects and not db.query(ExamTimetable).first():
        start_dt = date(2026, 7, 10)
        for i, subj in enumerate(subjects):
            et = ExamTimetable(
                exam_id=exam.exam_id,
                subject_id=subj.subject_id,
                room_number=f"Room {101 + i}",
                exam_date=start_dt + timedelta(days=i*2),
                start_time="10:00 AM",
                end_time="01:00 PM"
            )
            db.add(et)
            
    db.commit()
    db.close()
    print("Database seeding completed.")

if __name__ == "__main__":
    seed_academic_exams()
