from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from typing import List
from app.config.db import get_db
from .services import ProgressService
from .schemas import (
    StudentProgressSchema, SubjectPerformanceSchema, ProgressStrengthSchema,
    ProgressWeaknessSchema, ImprovementAreaSchema, ProgressTeacherCommentSchema,
    CoCurricularActivitySchema, BehaviourReportSchema, ProgressNotificationSchema
)
from .websocket import manager

router = APIRouter(prefix="/api/v1/progress", tags=["Progress"])

@router.websocket("/ws/{student_id}")
async def websocket_endpoint(websocket: WebSocket, student_id: int):
    await manager.connect(websocket, student_id)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket, student_id)

@router.get("/overall/{student_id}", response_model=StudentProgressSchema)
def get_overall_progress(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_overall_progress(student_id)

@router.get("/subject-performance/{student_id}", response_model=List[SubjectPerformanceSchema])
def get_subject_performance(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_subject_performance(student_id)

@router.get("/strengths/{student_id}", response_model=List[ProgressStrengthSchema])
def get_strengths(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_strengths(student_id)

@router.get("/weaknesses/{student_id}", response_model=List[ProgressWeaknessSchema])
def get_weaknesses(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_weaknesses(student_id)

@router.get("/improvement-areas/{student_id}", response_model=List[ImprovementAreaSchema])
def get_improvement_areas(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_improvement_areas(student_id)

@router.get("/teacher-comments/{student_id}", response_model=List[ProgressTeacherCommentSchema])
def get_teacher_comments(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_teacher_comments(student_id)

@router.get("/co-curricular/{student_id}", response_model=List[CoCurricularActivitySchema])
def get_co_curricular(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_co_curricular(student_id)

@router.get("/behaviour/{student_id}", response_model=BehaviourReportSchema)
def get_behaviour(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_behaviour_report(student_id)

@router.get("/notifications/{student_id}", response_model=List[ProgressNotificationSchema])
def get_notifications(student_id: int, db: Session = Depends(get_db)):
    service = ProgressService(db)
    return service.get_notifications(student_id)
