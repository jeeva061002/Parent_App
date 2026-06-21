import os
import uuid
from sqlalchemy.orm import Session
from datetime import datetime
from fastapi import HTTPException
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

from .models import (
    Subject, StudentSubject, Exam, Mark, RankHistory, 
    PerformanceAnalysis, TeacherComment, StudyMaterial, 
    ReportCard, AcademicNotification
)
from app.modules.attendance.models import Student

class AcademicService:
    def __init__(self, db: Session):
        self.db = db

    def get_student_info(self, student_id: int):
        student = self.db.query(Student).filter(Student.student_id == student_id).first()
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
        return student

    def get_subjects(self, student_id: int):
        # Join StudentSubject and Subject
        results = self.db.query(Subject).join(
            StudentSubject, Subject.subject_id == StudentSubject.subject_id
        ).filter(StudentSubject.student_id == student_id).all()
        return results

    def get_exams(self, student_id: int):
        # In a real app we might filter by the student's class, but here we just return all exams they have marks for
        # or all active exams. We'll return all exams for now.
        return self.db.query(Exam).all()

    def get_marks(self, student_id: int, exam_id: int = None):
        query = self.db.query(Mark, Subject.subject_name, Exam.exam_name).join(
            Subject, Mark.subject_id == Subject.subject_id
        ).join(
            Exam, Mark.exam_id == Exam.exam_id
        ).filter(Mark.student_id == student_id)
        
        if exam_id:
            query = query.filter(Mark.exam_id == exam_id)
            
        results = query.all()
        
        marks_list = []
        for mark, subject_name, exam_name in results:
            mark_dict = {
                "mark_id": mark.mark_id,
                "student_id": mark.student_id,
                "subject_id": mark.subject_id,
                "exam_id": mark.exam_id,
                "max_marks": mark.max_marks,
                "obtained_marks": mark.obtained_marks,
                "grade": mark.grade,
                "remarks": mark.remarks,
                "created_at": mark.created_at,
                "subject_name": subject_name,
                "exam_name": exam_name
            }
            marks_list.append(mark_dict)
            
        return marks_list

    def get_rank_history(self, student_id: int):
        query = self.db.query(RankHistory, Exam.exam_name).join(
            Exam, RankHistory.exam_id == Exam.exam_id
        ).filter(RankHistory.student_id == student_id).order_by(RankHistory.id.desc())
        
        results = []
        for rank, exam_name in query.all():
            r_dict = {
                "id": rank.id,
                "student_id": rank.student_id,
                "exam_id": rank.exam_id,
                "class_rank": rank.class_rank,
                "school_rank": rank.school_rank,
                "percentage": rank.percentage,
                "exam_name": exam_name
            }
            results.append(r_dict)
        return results

    def get_performance_analysis(self, student_id: int):
        perf = self.db.query(PerformanceAnalysis).filter(PerformanceAnalysis.student_id == student_id).first()
        if not perf:
            # Fallback dummy if not found
            perf = PerformanceAnalysis(
                id=1, student_id=student_id, strength_subject="N/A", weak_subject="N/A", 
                average_percentage=0.0, teacher_comment="No data", improvement_area="No data"
            )
        return perf

    def get_teacher_comments(self, student_id: int):
        return self.db.query(TeacherComment).filter(TeacherComment.student_id == student_id).order_by(TeacherComment.created_at.desc()).all()

    def get_study_materials(self, student_id: int):
        # We find subjects for student, then get materials for those subjects
        sub_query = self.db.query(StudentSubject.subject_id).filter(StudentSubject.student_id == student_id).subquery()
        query = self.db.query(StudyMaterial, Subject.subject_name).join(
            Subject, StudyMaterial.subject_id == Subject.subject_id
        ).filter(StudyMaterial.subject_id.in_(sub_query)).order_by(StudyMaterial.created_at.desc())
        
        results = []
        for material, subject_name in query.all():
            m_dict = {
                "id": material.id,
                "subject_id": material.subject_id,
                "title": material.title,
                "description": material.description,
                "file_url": material.file_url,
                "uploaded_by": material.uploaded_by,
                "created_at": material.created_at,
                "subject_name": subject_name
            }
            results.append(m_dict)
        return results

    def generate_report_card(self, student_id: int, exam_id: int):
        # Check if it already exists
        existing = self.db.query(ReportCard).filter(
            ReportCard.student_id == student_id,
            ReportCard.exam_id == exam_id
        ).first()
        
        if existing:
            query = self.db.query(ReportCard, Exam.exam_name).join(Exam, ReportCard.exam_id == Exam.exam_id).filter(ReportCard.id == existing.id).first()
            return {"id": query[0].id, "student_id": query[0].student_id, "exam_id": query[0].exam_id, "pdf_url": query[0].pdf_url, "generated_at": query[0].generated_at, "exam_name": query[1]}

        student = self.get_student_info(student_id)
        exam = self.db.query(Exam).filter(Exam.exam_id == exam_id).first()
        marks = self.get_marks(student_id, exam_id)
        
        # We will create a simple PDF in a static directory
        static_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../auth-system/frontend/dist/pdfs"))
        os.makedirs(static_dir, exist_ok=True)
        
        pdf_filename = f"report_card_{student_id}_{exam_id}_{uuid.uuid4().hex[:6]}.pdf"
        pdf_path = os.path.join(static_dir, pdf_filename)
        
        c = canvas.Canvas(pdf_path, pagesize=letter)
        c.drawString(100, 750, f"SmartParent ERP - Report Card")
        c.drawString(100, 730, f"Student: {student.name} (Adm No: {student.admission_no})")
        c.drawString(100, 710, f"Class: {student.class_name} - {student.section}")
        c.drawString(100, 690, f"Exam: {exam.exam_name if exam else 'Term Exam'}")
        
        y = 650
        c.drawString(100, y, "Subject | Max Marks | Obtained | Grade")
        y -= 20
        c.line(100, y+10, 500, y+10)
        
        total_obtained = 0
        total_max = 0
        
        for m in marks:
            c.drawString(100, y, f"{m['subject_name']} | {m['max_marks']} | {m['obtained_marks']} | {m['grade']}")
            total_obtained += m['obtained_marks']
            total_max += m['max_marks']
            y -= 20
            
        c.line(100, y+10, 500, y+10)
        y -= 20
        percentage = (total_obtained / total_max * 100) if total_max > 0 else 0
        c.drawString(100, y, f"Total: {total_obtained} / {total_max} ({percentage:.2f}%)")
        
        c.save()
        
        # Save to DB
        new_report = ReportCard(
            student_id=student_id,
            exam_id=exam_id,
            pdf_url=f"/pdfs/{pdf_filename}"
        )
        self.db.add(new_report)
        self.db.commit()
        self.db.refresh(new_report)
        
        query = self.db.query(ReportCard, Exam.exam_name).join(Exam, ReportCard.exam_id == Exam.exam_id).filter(ReportCard.id == new_report.id).first()
        return {"id": query[0].id, "student_id": query[0].student_id, "exam_id": query[0].exam_id, "pdf_url": query[0].pdf_url, "generated_at": query[0].generated_at, "exam_name": query[1]}

    def get_notifications(self, student_id: int):
        return self.db.query(AcademicNotification).filter(AcademicNotification.student_id == student_id).order_by(AcademicNotification.created_at.desc()).all()

    def get_timetable(self, student_id: int):
        from app.modules.academic.models import ExamTimetable, Subject
        query = self.db.query(
            Subject.subject_name.label("subject"),
            ExamTimetable.exam_date,
            ExamTimetable.start_time,
            ExamTimetable.end_time,
            ExamTimetable.room_number
        ).join(Subject, ExamTimetable.subject_id == Subject.subject_id)\
         .order_by(ExamTimetable.exam_date.asc(), ExamTimetable.start_time.asc()).all()
        
        return [
            {
                "subject": r.subject,
                "date": r.exam_date.strftime("%Y-%m-%d") if r.exam_date else "",
                "start_time": r.start_time,
                "end_time": r.end_time,
                "room_number": r.room_number
            } for r in query
        ]

    def generate_admit_card(self, student_id: int):
        student = self.get_student_info(student_id)
        static_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../auth-system/frontend/dist/pdfs"))
        os.makedirs(static_dir, exist_ok=True)
        pdf_filename = f"admit_card_{student_id}_{uuid.uuid4().hex[:6]}.pdf"
        pdf_path = os.path.join(static_dir, pdf_filename)
        
        c = canvas.Canvas(pdf_path, pagesize=letter)
        c.drawString(100, 750, f"SmartParent ERP - Admit Card")
        c.drawString(100, 730, f"Name: {student.name}")
        c.drawString(100, 710, f"Class: {student.class_name} - {student.section}")
        c.drawString(100, 690, f"Admission No: {student.admission_no}")
        
        y = 650
        c.drawString(100, y, "Subject | Date | Time | Room")
        y -= 20
        c.line(100, y+10, 500, y+10)
        
        timetable = self.get_timetable(student_id)
        for t in timetable:
            c.drawString(100, y, f"{t['subject']} | {t['date']} | {t['start_time']}-{t['end_time']} | Room {t['room_number']}")
            y -= 20
        c.save()
        return f"/pdfs/{pdf_filename}"

    def get_analytics(self, student_id: int):
        from app.modules.attendance.models import Attendance
        # This aggregates from performance and marks tables
        perf = self.get_performance_analysis(student_id)
        rank = self.db.query(RankHistory).filter(RankHistory.student_id == student_id).order_by(RankHistory.id.desc()).first()
        
        # Calculate attendance
        total_days = self.db.query(Attendance).filter(Attendance.student_id == student_id).count()
        present_days = self.db.query(Attendance).filter(Attendance.student_id == student_id, Attendance.status == 'Present').count()
        att_pct = (present_days / total_days * 100) if total_days > 0 else 100.0

        if perf:
            return {
                "overall_percentage": perf.average_percentage or 0,
                "highest_subject": perf.strength_subject or "N/A",
                "lowest_subject": perf.weak_subject or "N/A",
                "average_marks": perf.average_percentage or 0,
                "attendance_percentage": att_pct,
                "rank": rank.class_rank if rank else 0,
                "improvement_percentage": 5.2, # Dummy metric for analytics
                "weak_subject": perf.weak_subject or "N/A",
                "strong_subject": perf.strength_subject or "N/A",
                "top_subject": perf.strength_subject or "N/A"
            }
        return None
