from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from typing import List
from app.config.db import get_db
from .services import AcademicService
from .schemas import (
    SubjectSchema, ExamSchema, MarkSchema, RankHistorySchema, 
    PerformanceAnalysisSchema, TeacherCommentSchema, StudyMaterialSchema, 
    ReportCardSchema, AcademicNotificationSchema, TimetableSchema, AnalyticsSchema
)
from .websocket import manager


router = APIRouter(prefix="/api/v1/academic", tags=["Academic Dashboard"])

@router.get("/student/{student_id}")
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = AcademicService(db).get_student_info(student_id)
    return {"student_id": student.student_id, "name": student.name, "class_name": student.class_name, "section": student.section, "roll_no": student.roll_no}

@router.get("/subjects/{student_id}", response_model=List[SubjectSchema])
def get_subjects(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_subjects(student_id)

@router.get("/exams/{student_id}", response_model=List[ExamSchema])
def get_exams(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_exams(student_id)

@router.get("/marks/{student_id}/{exam_id}", response_model=List[MarkSchema])
def get_marks(student_id: int, exam_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_marks(student_id, exam_id)

@router.get("/marks/{student_id}", response_model=List[MarkSchema])
def get_all_marks(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_marks(student_id)

@router.get("/rank/{student_id}", response_model=List[RankHistorySchema])
def get_rank(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_rank_history(student_id)

@router.get("/performance/{student_id}", response_model=PerformanceAnalysisSchema)
def get_performance(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_performance_analysis(student_id)

@router.get("/comments/{student_id}", response_model=List[TeacherCommentSchema])
def get_comments(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_teacher_comments(student_id)

@router.get("/materials/{student_id}", response_model=List[StudyMaterialSchema])
def get_materials(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_study_materials(student_id)

@router.get("/report-card/{student_id}/{exam_id}", response_model=ReportCardSchema)
def get_report_card(student_id: int, exam_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).generate_report_card(student_id, exam_id)

@router.get("/notifications/{student_id}", response_model=List[AcademicNotificationSchema])
def get_notifications(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_notifications(student_id)

@router.get("/timetable/{student_id}", response_model=List[TimetableSchema])
def get_timetable(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_timetable(student_id)

@router.get("/admit-card/{student_id}")
def generate_admit_card(student_id: int, db: Session = Depends(get_db)):
    pdf_url = AcademicService(db).generate_admit_card(student_id)
    return {"pdf_url": pdf_url}

@router.get("/analytics/{student_id}", response_model=AnalyticsSchema)
def get_analytics(student_id: int, db: Session = Depends(get_db)):
    return AcademicService(db).get_analytics(student_id)

@router.websocket("/ws/{student_id}")
async def websocket_endpoint(websocket: WebSocket, student_id: int):
    await manager.connect(websocket, student_id)
    try:
        while True:
            data = await websocket.receive_text()
            # Parents only receive, they don't send commands.
    except WebSocketDisconnect:
        manager.disconnect(websocket, student_id)
