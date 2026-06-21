from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.config.db import get_db
from .schemas import HomeworkResponse, HomeworkCreate
from .services import HomeworkService

router = APIRouter(prefix="/homework", tags=["Homework"])

@router.get("/{student_id}", response_model=List[HomeworkResponse])
def get_student_homework(student_id: int, db: Session = Depends(get_db)):
    service = HomeworkService(db)
    return service.get_homework_by_student(student_id)

@router.post("/", response_model=HomeworkResponse)
def create_homework(hw: HomeworkCreate, db: Session = Depends(get_db)):
    service = HomeworkService(db)
    return service.create_homework(hw)
