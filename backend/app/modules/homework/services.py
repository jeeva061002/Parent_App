from sqlalchemy.orm import Session
from .models import Homework
from .schemas import HomeworkCreate

class HomeworkService:
    def __init__(self, db: Session):
        self.db = db

    def get_homework_by_student(self, student_id: int):
        return self.db.query(Homework).filter(Homework.student_id == student_id).all()

    def create_homework(self, hw: HomeworkCreate):
        db_hw = Homework(**hw.model_dump())
        self.db.add(db_hw)
        self.db.commit()
        self.db.refresh(db_hw)
        return db_hw
