from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date, datetime
from fastapi import HTTPException
import uuid

from app.modules.fees.models import Fee, Payment, Receipt, Fine, FeeCategory
from app.modules.fees.schemas import (
    FeeSummaryResponse, FeeBreakdownItem, PaymentHistoryItem,
    UpcomingDueItem, ReceiptItem, FineItem, CreateOrderResponse
)
from app.modules.attendance.models import Notification

class FeesService:
    def __init__(self, db: Session):
        self.db = db

    def get_summary(self, student_id: int) -> FeeSummaryResponse:
        fees = self.db.query(Fee).filter(Fee.student_id == student_id).all()
        
        total_fees = sum([f.amount for f in fees])
        paid_amount = sum([f.amount for f in fees if f.status == "Paid"])
        
        pending_amount = total_fees - paid_amount
        
        # Next due date: the earliest due date among non-paid fees
        pending_fees = [f for f in fees if f.status != "Paid"]
        next_due_date = min([f.due_date for f in pending_fees]) if pending_fees else None
        
        return FeeSummaryResponse(
            totalFees=total_fees,
            paidAmount=paid_amount,
            pendingAmount=pending_amount,
            nextDueDate=next_due_date
        )

    def get_breakdown(self, student_id: int) -> list[FeeBreakdownItem]:
        fees = self.db.query(Fee).filter(Fee.student_id == student_id).all()
        result = []
        for f in fees:
            result.append(FeeBreakdownItem(
                fee_id=f.fee_id,
                category=f.category.category_name,
                amount=f.amount,
                status=f.status
            ))
        return result

    def get_history(self, student_id: int) -> list[PaymentHistoryItem]:
        payments = self.db.query(Payment).filter(Payment.student_id == student_id).all()
        result = []
        for p in payments:
            # find receipt
            receipt = self.db.query(Receipt).filter(Receipt.payment_id == p.payment_id).first()
            result.append(PaymentHistoryItem(
                payment_id=p.payment_id,
                date=p.payment_date,
                transaction_id=p.transaction_id,
                amount=p.amount_paid,
                payment_method=p.payment_method,
                status=p.payment_status,
                receipt_url=receipt.receipt_url if receipt else None
            ))
        # Sort by date descending
        result.sort(key=lambda x: x.date, reverse=True)
        return result

    def get_upcoming(self, student_id: int) -> list[UpcomingDueItem]:
        fees = self.db.query(Fee).filter(Fee.student_id == student_id, Fee.status.in_(["Pending", "Overdue"])).all()
        today = date.today()
        result = []
        for f in fees:
            days_remaining = (f.due_date - today).days
            result.append(UpcomingDueItem(
                fee_id=f.fee_id,
                category=f.category.category_name,
                amount=f.amount,
                due_date=f.due_date,
                days_remaining=days_remaining
            ))
        # Sort by closest due date
        result.sort(key=lambda x: x.days_remaining)
        return result

    def get_receipts(self, student_id: int) -> list[ReceiptItem]:
        # get all receipts for payments made by this student
        payments = self.db.query(Payment.payment_id).filter(Payment.student_id == student_id).subquery()
        receipts = self.db.query(Receipt, Payment).join(Payment, Receipt.payment_id == Payment.payment_id).filter(Receipt.payment_id.in_(payments)).all()
        
        result = []
        for r, p in receipts:
            result.append(ReceiptItem(
                receipt_number=r.receipt_number,
                payment_date=p.payment_date,
                amount=p.amount_paid,
                receipt_url=r.receipt_url
            ))
        result.sort(key=lambda x: x.payment_date, reverse=True)
        return result

    def get_fines(self, student_id: int) -> list[FineItem]:
        fines = self.db.query(Fine).filter(Fine.student_id == student_id).all()
        result = []
        for f in fines:
            result.append(FineItem(
                late_fee=f.fine_amount,
                reason=f.reason,
                date=f.created_at
            ))
        result.sort(key=lambda x: x.date, reverse=True)
        return result

    def create_order(self, student_id: int, fee_id: int, amount: float) -> CreateOrderResponse:
        # Mock Razorpay Order Creation
        order_id = "order_" + str(uuid.uuid4()).replace("-", "")[:14]
        return CreateOrderResponse(
            order_id=order_id,
            amount=amount,
            currency="INR"
        )

    def verify_payment(self, student_id: int, fee_id: int, rzp_payment_id: str, rzp_order_id: str, signature: str):
        # Mock Payment Verification
        fee = self.db.query(Fee).filter(Fee.fee_id == fee_id, Fee.student_id == student_id).first()
        if not fee:
            raise HTTPException(status_code=404, detail="Fee record not found")
        
        if fee.status == "Paid":
            raise HTTPException(status_code=400, detail="Fee already paid")

        # 1. Update Fee Status
        fee.status = "Paid"
        
        # 2. Create Payment Record
        payment = Payment(
            student_id=student_id,
            fee_id=fee_id,
            transaction_id=rzp_payment_id,
            payment_method="Card", # Mocked
            amount_paid=fee.amount,
            payment_status="Success"
        )
        self.db.add(payment)
        self.db.commit()
        self.db.refresh(payment)

        # 3. Generate Receipt
        receipt = Receipt(
            payment_id=payment.payment_id,
            receipt_number="RCPT" + str(uuid.uuid4().hex)[:8].upper(),
            receipt_url="https://example.com/receipts/" + str(payment.payment_id) + ".pdf"
        )
        self.db.add(receipt)
        
        # 4. Create Notification
        notif = Notification(
            student_id=student_id,
            parent_id=fee.student.parent_id,
            module="Fees",
            title="Payment Successful",
            message=f"Payment of ₹{fee.amount} for {fee.category.category_name} was successful."
        )
        self.db.add(notif)
        
        self.db.commit()
        return {"status": "success", "message": "Payment verified successfully"}
