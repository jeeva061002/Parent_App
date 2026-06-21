from sqlalchemy.orm import Session
from datetime import datetime
from fastapi import HTTPException
from .models import (
    StudentProgress, SubjectPerformance, ProgressStrength, ProgressWeakness,
    ImprovementArea, ProgressTeacherComment, CoCurricularActivity, BehaviourReport,
    ProgressNotification
)
from app.modules.academic.models import Subject

class ProgressService:
    def __init__(self, db: Session):
        self.db = db

    def get_overall_progress(self, student_id: int):
        progress = self.db.query(StudentProgress).filter(StudentProgress.student_id == student_id).first()
        if not progress:
            # Fallback or dummy creation if none exists
            progress = StudentProgress(
                id=1, student_id=student_id, overall_progress=0, academic_score=0,
                co_curricular_score=0, behaviour_score=0, attendance_score=0
            )
        return progress

    def get_subject_performance(self, student_id: int):
        query = self.db.query(SubjectPerformance, Subject.subject_name).join(
            Subject, SubjectPerformance.subject_id == Subject.subject_id
        ).filter(SubjectPerformance.student_id == student_id).all()
        
        results = []
        for perf, sub_name in query:
            results.append({
                "id": perf.id,
                "student_id": perf.student_id,
                "subject_id": perf.subject_id,
                "term": perf.term,
                "marks": perf.marks,
                "grade": perf.grade,
                "performance_status": perf.performance_status,
                "subject_name": sub_name
            })
        return results

    def get_strengths(self, student_id: int):
        return self.db.query(ProgressStrength).filter(ProgressStrength.student_id == student_id).all()

    def get_weaknesses(self, student_id: int):
        return self.db.query(ProgressWeakness).filter(ProgressWeakness.student_id == student_id).all()

    def get_improvement_areas(self, student_id: int):
        return self.db.query(ImprovementArea).filter(ImprovementArea.student_id == student_id).all()

    def get_teacher_comments(self, student_id: int):
        return self.db.query(ProgressTeacherComment).filter(ProgressTeacherComment.student_id == student_id).order_by(ProgressTeacherComment.created_at.desc()).all()

    def get_co_curricular(self, student_id: int):
        return self.db.query(CoCurricularActivity).filter(CoCurricularActivity.student_id == student_id).order_by(CoCurricularActivity.event_date.desc()).all()

    def get_behaviour_report(self, student_id: int):
        report = self.db.query(BehaviourReport).filter(BehaviourReport.student_id == student_id).first()
        if not report:
            report = BehaviourReport(
                id=1, student_id=student_id, discipline_rating=0, respect_rating=0,
                responsibility_rating=0, cooperation_rating=0, punctuality_rating=0,
                overall_rating="No Data", remarks="No Data available"
            )
        return report

    def get_notifications(self, student_id: int):
        return self.db.query(ProgressNotification).filter(ProgressNotification.student_id == student_id).order_by(ProgressNotification.created_at.desc()).all()
