from sqlalchemy import Column, Integer, String, Float, Date, TIMESTAMP, ForeignKey, func, Text
from sqlalchemy.orm import relationship
from app.config.db import Base

class FeeCategory(Base):
    __tablename__ = "fee_categories"
    
    category_id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(100), unique=True, index=True)

class Fee(Base):
    __tablename__ = "fees"
    
    fee_id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    category_id = Column(Integer, ForeignKey("fee_categories.category_id"))
    academic_year = Column(String(20))
    term = Column(String(50))
    amount = Column(Float)
    due_date = Column(Date)
    status = Column(String(50), default="Pending") # Pending, Paid, Overdue, Partial
    
    student = relationship("Student")
    category = relationship("FeeCategory")

class Payment(Base):
    __tablename__ = "payments"
    
    payment_id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    fee_id = Column(Integer, ForeignKey("fees.fee_id"))
    transaction_id = Column(String(100), unique=True, index=True)
    payment_method = Column(String(50)) # UPI, Card, Net Banking, Wallet
    amount_paid = Column(Float)
    payment_date = Column(TIMESTAMP, server_default=func.now())
    payment_status = Column(String(50)) # Success, Failed, Pending
    
    student = relationship("Student")
    fee = relationship("Fee")

class Receipt(Base):
    __tablename__ = "receipts"
    
    receipt_id = Column(Integer, primary_key=True, index=True)
    payment_id = Column(Integer, ForeignKey("payments.payment_id"))
    receipt_number = Column(String(100), unique=True, index=True)
    receipt_url = Column(Text)
    generated_at = Column(TIMESTAMP, server_default=func.now())
    
    payment = relationship("Payment")

class Fine(Base):
    __tablename__ = "fines"
    
    fine_id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.student_id"))
    fee_id = Column(Integer, ForeignKey("fees.fee_id"))
    fine_amount = Column(Float)
    reason = Column(Text)
    created_at = Column(TIMESTAMP, server_default=func.now())
    
    student = relationship("Student")
    fee = relationship("Fee")
