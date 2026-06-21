import os
from dotenv import load_dotenv
load_dotenv()
import uuid
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.config.db import Base, engine, SessionLocal
from app.modules.auth.routers import router as auth_router
from app.modules.attendance.routers import router as attendance_router
from app.modules.fees.routers import router as fees_router
from app.modules.transport.routers import router as transport_router
from app.modules.transport.routers import driver_router
from app.modules.academic.routers import router as academic_router
from app.modules.progress.routers import router as progress_router
from app.modules.homework.routers import router as homework_router
from app.modules.notifications.routers import router as notifications_router
from app.modules.ai.routers import router as ai_router
from app.modules.communications.routers import router as communications_router
from app.modules.auth.models import Parent
from app.modules.attendance.models import Student, Attendance, SubjectAttendance, LeaveRequest, LateHistory, Notification
from app.modules.fees.models import FeeCategory, Fee, Payment, Receipt, Fine
from app.modules.transport.models import Driver, Bus, TransportIncharge, BusRoute, StudentBusMapping, LiveBusLocation
from app.modules.academic.models import Subject, StudentSubject, Exam, Mark, RankHistory, PerformanceAnalysis, TeacherComment, StudyMaterial, ReportCard, AcademicNotification
from app.modules.progress.models import StudentProgress, SubjectPerformance, ProgressStrength, ProgressWeakness, ImprovementArea, ProgressTeacherComment, CoCurricularActivity, BehaviourReport, ProgressNotification
from app.modules.homework.models import Homework
from datetime import date, time, timedelta, datetime

app = FastAPI(
    title="SmartParent API",
    description="FastAPI Backend for SmartParent Mobile/Web App",
    version="1.0.0"
)

# ── CORS Middleware ────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register Routers ───────────────────────────────────────────────────────────
app.include_router(auth_router, prefix="/api")
app.include_router(auth_router, prefix="/api/v1")
app.include_router(attendance_router, prefix="/api/v1")
app.include_router(fees_router, prefix="/api/v1")
app.include_router(transport_router)
app.include_router(driver_router)
app.include_router(academic_router)
app.include_router(progress_router, prefix="/api/v1")
app.include_router(homework_router, prefix="/api/v1")
app.include_router(notifications_router, prefix="/api/v1")
app.include_router(ai_router, prefix="/api/v1")
app.include_router(communications_router, prefix="/api/v1")

# ── Seed Dummy Data on Startup ────────────────────────────────────────────────
def seed_dummy_data():
    db = SessionLocal()
    try:
        # Check if parent already exists
        parent = db.query(Parent).filter(Parent.email == "ravi@example.com").first()
        if not parent:
            parent = Parent(name="Ravi Kumar", email="ravi@example.com", mobile="9876543210")
            db.add(parent)
            db.commit()
            db.refresh(parent)
            print("[INFO] Seeded Parent Ravi Kumar")

        # Check if student exists
        student = db.query(Student).filter(Student.parent_id == parent.parent_id).first()
        if not student:
            student = Student(
                admission_no="ADM2024089",
                name="Rahul Kumar",
                class_name="8",
                section="A",
                roll_no=12,
                parent_id=parent.parent_id
            )
            db.add(student)
            db.commit()
            db.refresh(student)
            print("[INFO] Seeded Student Rahul Kumar")

            # === ATTENDANCE MODULE SEEDING ===
            start_date = date.today() - timedelta(days=35)
            attendance_records = []
            subject_records = []
            
            subjects = [
                ("MATH", "Mathematics"),
                ("SCI", "Science"),
                ("ENG", "English"),
                ("SOC", "Social Science"),
                ("HIN", "Hindi"),
                ("COMP", "Computer")
            ]

            for i in range(35):
                current_date = start_date + timedelta(days=i)
                if current_date.weekday() == 6:
                    continue

                if i % 15 == 0:
                    status = "Absent"
                    check_in, check_out = None, None
                elif i % 12 == 0:
                    status = "Late"
                    check_in, check_out = time(9, 15), time(15, 30)
                else:
                    status = "Present"
                    check_in, check_out = time(8, 45), time(15, 30)

                att = Attendance(
                    student_id=student.student_id,
                    date=current_date,
                    status=status,
                    check_in_time=check_in,
                    check_out_time=check_out,
                    marked_by="Class Teacher"
                )
                attendance_records.append(att)

                for sub_id, sub_name in subjects:
                    sub_status = "Present"
                    if status == "Absent":
                        sub_status = "Absent"
                    elif i % 7 == 0 and sub_id == "MATH":
                        sub_status = "Absent"

                    sub_att = SubjectAttendance(
                        student_id=student.student_id,
                        subject_id=sub_id,
                        subject_name=sub_name,
                        date=current_date,
                        status=sub_status
                    )
                    subject_records.append(sub_att)

            db.add_all(attendance_records)
            db.add_all(subject_records)
            
            leave1 = LeaveRequest(student_id=student.student_id, parent_id=parent.parent_id, from_date=date.today() - timedelta(days=10), to_date=date.today() - timedelta(days=9), reason="Medical Checkup", status="Approved")
            leave2 = LeaveRequest(student_id=student.student_id, parent_id=parent.parent_id, from_date=date.today() - timedelta(days=2), to_date=date.today() - timedelta(days=2), reason="Family Event", status="Pending")
            db.add_all([leave1, leave2])

            late1 = LateHistory(student_id=student.student_id, date=date.today() - timedelta(days=12), arrival_time=time(9, 15))
            late2 = LateHistory(student_id=student.student_id, date=date.today() - timedelta(days=24), arrival_time=time(9, 10))
            db.add_all([late1, late2])
            db.commit()

            # === FEES MODULE SEEDING ===
            categories = [
                FeeCategory(category_name="Tuition Fee"),
                FeeCategory(category_name="Transport Fee"),
                FeeCategory(category_name="Books & Study Material"),
                FeeCategory(category_name="Exam Fee"),
                FeeCategory(category_name="Miscellaneous")
            ]
            db.add_all(categories)
            db.commit()
            for c in categories: db.refresh(c)

            fee1 = Fee(student_id=student.student_id, category_id=categories[0].category_id, academic_year="2025-2026", term="Term 1", amount=25000, due_date=date.today() - timedelta(days=30), status="Paid")
            fee2 = Fee(student_id=student.student_id, category_id=categories[0].category_id, academic_year="2025-2026", term="Term 2", amount=25000, due_date=date.today() + timedelta(days=15), status="Pending")
            fee3 = Fee(student_id=student.student_id, category_id=categories[1].category_id, academic_year="2025-2026", term="Term 1", amount=5000, due_date=date.today() - timedelta(days=30), status="Paid")
            fee4 = Fee(student_id=student.student_id, category_id=categories[1].category_id, academic_year="2025-2026", term="Term 2", amount=5000, due_date=date.today() + timedelta(days=15), status="Pending")
            fee5 = Fee(student_id=student.student_id, category_id=categories[2].category_id, academic_year="2025-2026", term="Annual", amount=8000, due_date=date.today() - timedelta(days=60), status="Paid")
            fee6 = Fee(student_id=student.student_id, category_id=categories[3].category_id, academic_year="2025-2026", term="Term 1", amount=1500, due_date=date.today() - timedelta(days=5), status="Overdue")

            db.add_all([fee1, fee2, fee3, fee4, fee5, fee6])
            db.commit()
            db.refresh(fee1); db.refresh(fee3); db.refresh(fee5); db.refresh(fee6)

            pay1 = Payment(student_id=student.student_id, fee_id=fee5.fee_id, transaction_id="TXN_101", payment_method="Net Banking", amount_paid=8000, payment_date=datetime.now() - timedelta(days=65), payment_status="Success")
            pay2 = Payment(student_id=student.student_id, fee_id=fee1.fee_id, transaction_id="TXN_102", payment_method="UPI", amount_paid=25000, payment_date=datetime.now() - timedelta(days=35), payment_status="Success")
            pay3 = Payment(student_id=student.student_id, fee_id=fee3.fee_id, transaction_id="TXN_103", payment_method="Card", amount_paid=5000, payment_date=datetime.now() - timedelta(days=32), payment_status="Success")
            db.add_all([pay1, pay2, pay3])
            db.commit()
            db.refresh(pay1); db.refresh(pay2); db.refresh(pay3)

            rcpt1 = Receipt(payment_id=pay1.payment_id, receipt_number="RCPT-001", receipt_url="https://example.com/rcpt-001.pdf", generated_at=pay1.payment_date)
            rcpt2 = Receipt(payment_id=pay2.payment_id, receipt_number="RCPT-002", receipt_url="https://example.com/rcpt-002.pdf", generated_at=pay2.payment_date)
            rcpt3 = Receipt(payment_id=pay3.payment_id, receipt_number="RCPT-003", receipt_url="https://example.com/rcpt-003.pdf", generated_at=pay3.payment_date)
            db.add_all([rcpt1, rcpt2, rcpt3])
            
            fine1 = Fine(student_id=student.student_id, fee_id=fee6.fee_id, fine_amount=150, reason="Late submission of Term 1 Exam Fee", created_at=datetime.now() - timedelta(days=2))
            db.add(fine1)
            db.commit()

            # === TRANSPORT MODULE SEEDING ===
            driver1 = Driver(name="Rajesh Kumar", mobile="9876543210", photo_url="https://example.com/driver1.jpg", license_number="TN09 2014 1234567", experience="8+ Years")
            incharge1 = TransportIncharge(name="Suresh Kumar", mobile="8765432109", email="suresh.kumar@school.com")
            db.add_all([driver1, incharge1])
            db.commit()
            db.refresh(driver1)

            bus1 = Bus(bus_number="TN 09 AB 1234", vehicle_number="TN09AB1234", route_name="Anna Nagar - School", driver_id=driver1.driver_id)
            db.add(bus1)
            db.commit()
            db.refresh(bus1)

            routes = [
                BusRoute(bus_id=bus1.bus_id, stop_name="Anna Nagar", latitude=13.0827, longitude=80.2707, stop_order=1, arrival_time="08:00 AM"),
                BusRoute(bus_id=bus1.bus_id, stop_name="Shenoy Nagar", latitude=13.0789, longitude=80.2265, stop_order=2, arrival_time="08:08 AM"),
                BusRoute(bus_id=bus1.bus_id, stop_name="Kilpauk", latitude=13.0811, longitude=80.2415, stop_order=3, arrival_time="08:15 AM"),
                BusRoute(bus_id=bus1.bus_id, stop_name="Chetpet", latitude=13.0694, longitude=80.2413, stop_order=4, arrival_time="08:22 AM"),
                BusRoute(bus_id=bus1.bus_id, stop_name="Nungambakkam", latitude=13.0604, longitude=80.2405, stop_order=5, arrival_time="08:30 AM"),
                BusRoute(bus_id=bus1.bus_id, stop_name="School", latitude=13.0475, longitude=80.2472, stop_order=6, arrival_time="08:40 AM")
            ]
            db.add_all(routes)
            
            mapping = StudentBusMapping(student_id=student.student_id, bus_id=bus1.bus_id, pickup_stop="Nungambakkam", drop_stop="Nungambakkam")
            db.add(mapping)
            db.commit()

            # === GLOBAL NOTIFICATIONS ===
            notifs = [
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="Attendance", title="Late Coming Alert", message="Rahul arrived late today.", is_read=False),
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="Homework", title="Pending Homework", message="Maths Homework 4 is due tomorrow.", is_read=False),
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="Fees", title="Fee Overdue", message="Exam fee is overdue by 5 days. Late fine added.", is_read=False),
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="Academics", title="Report Card", message="Term-1 report card available.", is_read=True),
            ]
            db.add_all(notifs)
            db.commit()

            # === ACADEMIC MODULE SEEDING ===
            # 1. Subjects
            sub1 = Subject(subject_name="Mathematics", subject_code="MATH101", teacher_name="Mr. Sharma", teacher_id=101)
            sub2 = Subject(subject_name="Science", subject_code="SCI102", teacher_name="Mrs. Gupta", teacher_id=102)
            sub3 = Subject(subject_name="English", subject_code="ENG103", teacher_name="Ms. Davis", teacher_id=103)
            sub4 = Subject(subject_name="Tamil", subject_code="TAM104", teacher_name="Mr. Murugan", teacher_id=104)
            sub5 = Subject(subject_name="Computer", subject_code="COMP105", teacher_name="Mr. Tech", teacher_id=105)
            db.add_all([sub1, sub2, sub3, sub4, sub5])
            db.commit()
            db.refresh(sub1); db.refresh(sub2); db.refresh(sub3); db.refresh(sub4); db.refresh(sub5)

            # 2. Student Subjects
            db.add_all([
                StudentSubject(student_id=student.student_id, subject_id=sub1.subject_id),
                StudentSubject(student_id=student.student_id, subject_id=sub2.subject_id),
                StudentSubject(student_id=student.student_id, subject_id=sub3.subject_id),
                StudentSubject(student_id=student.student_id, subject_id=sub4.subject_id),
                StudentSubject(student_id=student.student_id, subject_id=sub5.subject_id),
            ])
            db.commit()

            # 3. Exams
            exam1 = Exam(exam_name="Unit Test 1", exam_type="Unit Test", term="Term 1", academic_year="2025-2026", start_date=date.today()-timedelta(days=90), end_date=date.today()-timedelta(days=85), status="Published")
            exam2 = Exam(exam_name="Quarterly Exam", exam_type="Quarterly", term="Term 1", academic_year="2025-2026", start_date=date.today()-timedelta(days=60), end_date=date.today()-timedelta(days=50), status="Published")
            exam3 = Exam(exam_name="Half Yearly Exam", exam_type="Half Yearly", term="Term 2", academic_year="2025-2026", start_date=date.today()-timedelta(days=30), end_date=date.today()-timedelta(days=20), status="Published")
            exam4 = Exam(exam_name="Annual Exam", exam_type="Annual", term="Term 2", academic_year="2025-2026", start_date=date.today()+timedelta(days=30), end_date=date.today()+timedelta(days=40), status="Scheduled")
            db.add_all([exam1, exam2, exam3, exam4])
            db.commit()
            db.refresh(exam1); db.refresh(exam2); db.refresh(exam3); db.refresh(exam4)

            # 4. Marks (For Unit Test, Quarterly, Half Yearly)
            # Unit Test
            db.add_all([
                Mark(student_id=student.student_id, subject_id=sub1.subject_id, exam_id=exam1.exam_id, max_marks=100, obtained_marks=80, grade="B", remarks="Good", created_at=datetime.now()-timedelta(days=80)),
                Mark(student_id=student.student_id, subject_id=sub2.subject_id, exam_id=exam1.exam_id, max_marks=100, obtained_marks=72, grade="C", remarks="Needs Improvement", created_at=datetime.now()-timedelta(days=80)),
                Mark(student_id=student.student_id, subject_id=sub3.subject_id, exam_id=exam1.exam_id, max_marks=100, obtained_marks=85, grade="B+", remarks="Very Good", created_at=datetime.now()-timedelta(days=80)),
                Mark(student_id=student.student_id, subject_id=sub4.subject_id, exam_id=exam1.exam_id, max_marks=100, obtained_marks=88, grade="B+", remarks="Very Good", created_at=datetime.now()-timedelta(days=80)),
                Mark(student_id=student.student_id, subject_id=sub5.subject_id, exam_id=exam1.exam_id, max_marks=100, obtained_marks=95, grade="A", remarks="Excellent", created_at=datetime.now()-timedelta(days=80)),
            ])
            # Quarterly
            db.add_all([
                Mark(student_id=student.student_id, subject_id=sub1.subject_id, exam_id=exam2.exam_id, max_marks=100, obtained_marks=84, grade="B+", remarks="Good Progress", created_at=datetime.now()-timedelta(days=45)),
                Mark(student_id=student.student_id, subject_id=sub2.subject_id, exam_id=exam2.exam_id, max_marks=100, obtained_marks=75, grade="C+", remarks="Average", created_at=datetime.now()-timedelta(days=45)),
                Mark(student_id=student.student_id, subject_id=sub3.subject_id, exam_id=exam2.exam_id, max_marks=100, obtained_marks=89, grade="A", remarks="Excellent", created_at=datetime.now()-timedelta(days=45)),
                Mark(student_id=student.student_id, subject_id=sub4.subject_id, exam_id=exam2.exam_id, max_marks=100, obtained_marks=90, grade="A", remarks="Excellent", created_at=datetime.now()-timedelta(days=45)),
                Mark(student_id=student.student_id, subject_id=sub5.subject_id, exam_id=exam2.exam_id, max_marks=100, obtained_marks=98, grade="A+", remarks="Outstanding", created_at=datetime.now()-timedelta(days=45)),
            ])
            # Half Yearly
            db.add_all([
                Mark(student_id=student.student_id, subject_id=sub1.subject_id, exam_id=exam3.exam_id, max_marks=100, obtained_marks=95, grade="A", remarks="Excellent Progress", created_at=datetime.now()-timedelta(days=15)),
                Mark(student_id=student.student_id, subject_id=sub2.subject_id, exam_id=exam3.exam_id, max_marks=100, obtained_marks=72, grade="C", remarks="Focus on diagrams", created_at=datetime.now()-timedelta(days=15)),
                Mark(student_id=student.student_id, subject_id=sub3.subject_id, exam_id=exam3.exam_id, max_marks=100, obtained_marks=88, grade="B+", remarks="Good", created_at=datetime.now()-timedelta(days=15)),
                Mark(student_id=student.student_id, subject_id=sub4.subject_id, exam_id=exam3.exam_id, max_marks=100, obtained_marks=91, grade="A", remarks="Excellent", created_at=datetime.now()-timedelta(days=15)),
                Mark(student_id=student.student_id, subject_id=sub5.subject_id, exam_id=exam3.exam_id, max_marks=100, obtained_marks=100, grade="A+", remarks="Outstanding", created_at=datetime.now()-timedelta(days=15)),
            ])
            db.commit()

            # 5. Rank History
            db.add_all([
                RankHistory(student_id=student.student_id, exam_id=exam1.exam_id, class_rank=8, school_rank=45, percentage=84.0),
                RankHistory(student_id=student.student_id, exam_id=exam2.exam_id, class_rank=5, school_rank=32, percentage=87.2),
                RankHistory(student_id=student.student_id, exam_id=exam3.exam_id, class_rank=3, school_rank=18, percentage=89.2),
            ])
            db.commit()

            # 6. Performance Analysis
            perf = PerformanceAnalysis(
                student_id=student.student_id,
                strength_subject="Computer, Mathematics",
                weak_subject="Science",
                average_percentage=89.2,
                teacher_comment="Rahul has shown tremendous improvement in Mathematics. However, he needs to concentrate more on Science, particularly physics derivations. Overall, good progress.",
                improvement_area="Revise Science diagrams and physics formulas daily."
            )
            db.add(perf)
            db.commit()

            # 7. Teacher Comments
            db.add_all([
                TeacherComment(student_id=student.student_id, teacher_name="Mrs. Gupta", comment="Rahul is very attentive but needs to practice Science mock papers.", created_at=datetime.now()-timedelta(days=10)),
                TeacherComment(student_id=student.student_id, teacher_name="Mr. Sharma", comment="Excellent performance in the recent Math surprise test!", created_at=datetime.now()-timedelta(days=5)),
            ])
            db.commit()

            # 8. Study Materials
            db.add_all([
                StudyMaterial(subject_id=sub1.subject_id, title="Trigonometry Formulas", description="Important formulas for Term 2", file_url="https://example.com/trig.pdf", uploaded_by="Mr. Sharma", created_at=datetime.now()-timedelta(days=2)),
                StudyMaterial(subject_id=sub2.subject_id, title="Light & Optics Notes", description="Chapter 4 complete notes", file_url="https://example.com/optics.pdf", uploaded_by="Mrs. Gupta", created_at=datetime.now()-timedelta(days=4)),
                StudyMaterial(subject_id=sub5.subject_id, title="Python Basics", description="Introduction to loops", file_url="https://example.com/python.pdf", uploaded_by="Mr. Tech", created_at=datetime.now()-timedelta(days=7)),
            ])
            db.commit()

            # 9. Academic Notifications
            db.add_all([
                AcademicNotification(student_id=student.student_id, title="Half Yearly Results Published", message="Check your detailed report card.", is_read=False, created_at=datetime.now()-timedelta(days=15)),
                AcademicNotification(student_id=student.student_id, title="New Study Material", message="Trigonometry Formulas uploaded by Mr. Sharma.", is_read=False, created_at=datetime.now()-timedelta(days=2)),
                AcademicNotification(student_id=student.student_id, title="Teacher Comment", message="Mr. Sharma added a new remark on your profile.", is_read=False, created_at=datetime.now()-timedelta(days=5)),
            ])
            print("[INFO] Seeded Academic Module records successfully!")

            # === PROGRESS MODULE SEEDING ===
            # 1. Student Progress Overall
            prog_overall = StudentProgress(student_id=student.student_id, overall_progress=85.5, academic_score=89.2, co_curricular_score=82.0, behaviour_score=90.0, attendance_score=95.0)
            db.add(prog_overall)
            db.commit()

            # 2. Subject Performance (Term Wise)
            db.add_all([
                SubjectPerformance(student_id=student.student_id, subject_id=sub1.subject_id, term="Term 1", marks=80, grade="B", performance_status="Good"),
                SubjectPerformance(student_id=student.student_id, subject_id=sub1.subject_id, term="Term 2", marks=95, grade="A", performance_status="Excellent"),
                SubjectPerformance(student_id=student.student_id, subject_id=sub2.subject_id, term="Term 1", marks=72, grade="C", performance_status="Average"),
                SubjectPerformance(student_id=student.student_id, subject_id=sub2.subject_id, term="Term 2", marks=75, grade="C+", performance_status="Average"),
            ])
            db.commit()

            # 3. Strengths & Weaknesses
            db.add_all([
                ProgressStrength(student_id=student.student_id, title="Logical Reasoning", description="Excellent problem solving skills in Mathematics."),
                ProgressStrength(student_id=student.student_id, title="Communication", description="Articulates thoughts clearly in English group discussions."),
                ProgressWeakness(student_id=student.student_id, title="Time Management", description="Often rushes through the final sections of Science exams."),
                ProgressWeakness(student_id=student.student_id, title="Attention to Detail", description="Misses minor physics units in answers.")
            ])
            db.commit()

            # 4. Improvement Areas
            db.add_all([
                ImprovementArea(student_id=student.student_id, title="Study Planning", description="Needs a structured timetable for Science.", recommendation="Allocate 45 mins daily strictly for Science revisions."),
                ImprovementArea(student_id=student.student_id, title="Practice Daily", description="Maths requires continuous practice.", recommendation="Solve 5 additional math problems everyday.")
            ])
            db.commit()

            # 5. Teacher Comments (Progress Specific)
            db.add_all([
                ProgressTeacherComment(student_id=student.student_id, teacher_name="Mr. Sharma", teacher_subject="Mathematics", comment="Rahul is showing brilliant aptitude. Keep it up!", created_at=datetime.now()-timedelta(days=2)),
                ProgressTeacherComment(student_id=student.student_id, teacher_name="Mrs. Gupta", teacher_subject="Science", comment="Please ensure Rahul completes the Physics lab manual.", created_at=datetime.now()-timedelta(days=7))
            ])
            db.commit()

            # 6. Co-Curricular
            db.add_all([
                CoCurricularActivity(student_id=student.student_id, activity_name="Inter-School Debate", category="Clubs", achievement="Winner", status="Completed", event_date=date.today()-timedelta(days=20)),
                CoCurricularActivity(student_id=student.student_id, activity_name="Annual Sports Day - 100m Relay", category="Sports", achievement="Runner Up", status="Completed", event_date=date.today()-timedelta(days=40)),
                CoCurricularActivity(student_id=student.student_id, activity_name="Science Fair", category="Science Club", achievement="Participant", status="Completed", event_date=date.today()-timedelta(days=60))
            ])
            db.commit()

            # 7. Behaviour Report
            bhv = BehaviourReport(
                student_id=student.student_id,
                discipline_rating=85,
                respect_rating=95,
                responsibility_rating=80,
                cooperation_rating=90,
                punctuality_rating=70,
                overall_rating="Good",
                remarks="Rahul is very respectful and cooperative. However, his punctuality in morning assemblies needs improvement."
            )
            db.add(bhv)
            db.commit()

            # 8. Notifications
            db.add_all([
                ProgressNotification(student_id=student.student_id, title="Performance Improved", message="Rahul's Math score improved by 15% in Term 2.", is_read=False, created_at=datetime.now()-timedelta(hours=2)),
                ProgressNotification(student_id=student.student_id, title="Activity Achievement", message="Rahul won 1st prize in Inter-School Debate!", is_read=True, created_at=datetime.now()-timedelta(days=20))
            ])
            db.commit()

            print("[INFO] Seeded Progress Module records successfully!")

            # 9. Homework & Global Notifications
            from app.modules.homework.models import Homework, HomeworkStatus
            
            db.add_all([
                Homework(student_id=student.student_id, subject_name="Mathematics", title="Algebra Exercise 4.2", description="Complete all odd numbered questions", due_date=date.today() + timedelta(days=1), status=HomeworkStatus.PENDING),
                Homework(student_id=student.student_id, subject_name="Science", title="Physics Lab Record", description="Draw the circuits and write conclusions", due_date=date.today() - timedelta(days=1), status=HomeworkStatus.COMPLETED)
            ])
            db.commit()

            db.add_all([
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="General", title="Tomorrow is a Holiday", message="School will remain closed tomorrow due to heavy rain.", created_at=datetime.now()),
                Notification(parent_id=parent.parent_id, student_id=student.student_id, module="Fees", title="Term 2 Fees Due", message="Please pay the term 2 fees before the 15th.", created_at=datetime.now() - timedelta(days=2))
            ])
            db.commit()
            print("[INFO] Seeded Homework & Notification records successfully!")

            # 10. Communications
            from app.modules.communications.models import ChatMessage, Announcement, Circular, SchoolEvent, CommunicationLog, AlertPreference
            
            db.add_all([
                ChatMessage(sender_type="PARENT", sender_id=parent.parent_id, receiver_type="TEACHER", receiver_id=1, message="Hello teacher, Rahul has been struggling with Math.", chat_type="TEACHER", timestamp=datetime.now() - timedelta(days=1)),
                ChatMessage(sender_type="TEACHER", sender_id=1, receiver_type="PARENT", receiver_id=parent.parent_id, message="Hi! We have scheduled extra classes on Saturday. Please send him.", chat_type="TEACHER", timestamp=datetime.now() - timedelta(hours=20)),
                ChatMessage(sender_type="PARENT", sender_id=parent.parent_id, receiver_type="ADMIN", receiver_id=1, message="I would like to update my mobile number.", chat_type="ADMIN", timestamp=datetime.now() - timedelta(days=2)),
                Announcement(title="School Reopening", content="The school will reopen on June 5th for all classes.", posted_by="Principal", date_posted=datetime.now() - timedelta(days=5)),
                Announcement(title="Science Exhibition", content="All students must submit their projects by June 10th.", posted_by="Science Dept", date_posted=datetime.now() - timedelta(days=2)),
                Circular(title="Term 2 Fees Circular", description="Details regarding term 2 fee structure and deadlines.", date_issued=datetime.now() - timedelta(days=10)),
                SchoolEvent(title="Annual Sports Meet", description="Join us for the 10th Annual Sports Meet.", event_date=datetime.now() + timedelta(days=15), location="School Ground"),
                SchoolEvent(title="Parent-Teacher Meeting", description="Mandatory PTM for Class 8.", event_date=datetime.now() + timedelta(days=5), location="Classroom 8A"),
                AlertPreference(parent_id=parent.parent_id, push_enabled=True, sms_enabled=True, email_enabled=False),
                CommunicationLog(parent_id=parent.parent_id, type="PUSH", title="Attendance Alert", message="Rahul was present today.", status="SENT", timestamp=datetime.now() - timedelta(hours=2)),
                CommunicationLog(parent_id=parent.parent_id, type="SMS", title="Fees Reminder", message="Term 2 fees due.", status="SENT", timestamp=datetime.now() - timedelta(days=2))
            ])
            db.commit()
            print("[INFO] Seeded Communications records successfully!")


    except Exception as e:
        print(f"[WARNING] Error seeding dummy data: {str(e)}")
    finally:
        db.close()

@app.on_event("startup")
def startup_event():
    print("[INFO] Initializing Database Tables...")
    Base.metadata.create_all(bind=engine)
    print("[INFO] Seeding Dummy Datasets...")
    seed_dummy_data()

# ── SPA Static File Serving ───────────────────────────────────────────────────
@app.get("/{catchall:path}")
def serve_react_app(catchall: str):
    if catchall.startswith("api") or catchall.startswith("docs") or catchall.startswith("openapi.json"):
        return None
        
    dist_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../auth-system/frontend/dist"))
    file_path = os.path.join(dist_dir, catchall)
    
    if os.path.exists(file_path) and os.path.isfile(file_path):
        return FileResponse(file_path)
    
    return FileResponse(os.path.join(dist_dir, "index.html"))
