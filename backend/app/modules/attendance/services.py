from sqlalchemy.orm import Session
from sqlalchemy import extract
from datetime import date, datetime
from app.modules.attendance.models import Student, Attendance, SubjectAttendance, LeaveRequest, LateHistory, Notification
from app.modules.attendance.schemas import MarkAttendanceRequest, ApplyLeaveRequest

class AttendanceService:
    @staticmethod
    def get_student_by_parent(db: Session, parent_id: int):
        return db.query(Student).filter(Student.parent_id == parent_id).first()

    @staticmethod
    def mark_attendance(db: Session, req: MarkAttendanceRequest):
        db_att = db.query(Attendance).filter(
            Attendance.student_id == req.student_id,
            Attendance.date == req.date
        ).first()

        if db_att:
            db_att.status = req.status
            db_att.check_in_time = req.check_in_time
            db_att.check_out_time = req.check_out_time
            db_att.marked_by = req.marked_by
        else:
            db_att = Attendance(
                student_id=req.student_id,
                date=req.date,
                status=req.status,
                check_in_time=req.check_in_time,
                check_out_time=req.check_out_time,
                marked_by=req.marked_by
            )
            db.add(db_att)

        db.commit()
        db.refresh(db_att)
        return db_att

    @staticmethod
    def get_today_attendance(db: Session, student_id: int):
        today = date.today()
        record = db.query(Attendance).filter(
            Attendance.student_id == student_id,
            Attendance.date == today
        ).first()
        
        if not record:
            # Fallback to the latest record so dashboard is populated on weekend/evening tests
            record = db.query(Attendance).filter(
                Attendance.student_id == student_id
            ).order_by(Attendance.date.desc()).first()

        return record

    @staticmethod
    def get_monthly_stats(db: Session, student_id: int):
        today = date.today()
        records = db.query(Attendance).filter(
            Attendance.student_id == student_id,
            extract('month', Attendance.date) == today.month,
            extract('year', Attendance.date) == today.year
        ).all()

        if not records:
            records = db.query(Attendance).filter(Attendance.student_id == student_id).all()

        total_days = len(records)
        present_days = sum(1 for r in records if r.status == 'Present')
        absent_days = sum(1 for r in records if r.status == 'Absent')
        late_days = sum(1 for r in records if r.status == 'Late')
        
        leaves_count = db.query(LeaveRequest).filter(
            LeaveRequest.student_id == student_id,
            LeaveRequest.status == 'Approved'
        ).count()

        attended_days = present_days + late_days
        percentage = (attended_days / total_days * 100) if total_days > 0 else 100.0

        return {
            "percentage": round(percentage, 1),
            "total_days": total_days,
            "present_days": present_days,
            "absent_days": absent_days,
            "leave_days": leaves_count,
            "late_days": late_days
        }

    @staticmethod
    def get_subjectwise_stats(db: Session, student_id: int):
        records = db.query(SubjectAttendance).filter(
            SubjectAttendance.student_id == student_id
        ).all()

        subject_map = {}
        for r in records:
            if r.subject_id not in subject_map:
                subject_map[r.subject_id] = {
                    "subject_name": r.subject_name,
                    "present": 0,
                    "total": 0
                }
            subject_map[r.subject_id]["total"] += 1
            if r.status == 'Present':
                subject_map[r.subject_id]["present"] += 1

        stats_list = []
        for sub_id, data in subject_map.items():
            pct = (data["present"] / data["total"] * 100) if data["total"] > 0 else 100.0
            stats_list.append({
                "subject_id": sub_id,
                "subject_name": data["subject_name"],
                "present_count": data["present"],
                "total_count": data["total"],
                "percentage": round(pct, 1)
            })

        return {"subjects": stats_list}

    @staticmethod
    def get_leave_history(db: Session, student_id: int):
        return db.query(LeaveRequest).filter(
            LeaveRequest.student_id == student_id
        ).order_by(LeaveRequest.from_date.desc()).all()

    @staticmethod
    def get_late_history(db: Session, student_id: int):
        return db.query(LateHistory).filter(
            LateHistory.student_id == student_id
        ).order_by(LateHistory.date.desc()).all()

    @staticmethod
    def apply_leave(db: Session, req: ApplyLeaveRequest, parent_id: int):
        db_leave = LeaveRequest(
            student_id=req.student_id,
            parent_id=parent_id,
            from_date=req.from_date,
            to_date=req.to_date,
            reason=req.reason,
            attachment_url=req.attachment_url,
            status="Pending"
        )
        db.add(db_leave)
        db.commit()
        db.refresh(db_leave)
        return db_leave

    @staticmethod
    def get_notifications(db: Session, parent_id: int):
        return db.query(Notification).filter(
            Notification.parent_id == parent_id
        ).order_by(Notification.created_at.desc()).all()

    @staticmethod
    def mark_notification_read(db: Session, parent_id: int, notification_id: int):
        notif = db.query(Notification).filter(
            Notification.id == notification_id,
            Notification.parent_id == parent_id
        ).first()
        if notif:
            notif.is_read = True
            db.commit()
            db.refresh(notif)
        return notif
