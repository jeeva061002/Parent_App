from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime

class FeeSummaryResponse(BaseModel):
    totalFees: float
    paidAmount: float
    pendingAmount: float
    nextDueDate: Optional[date]

class FeeBreakdownItem(BaseModel):
    fee_id: int
    category: str
    amount: float
    status: str

class PaymentHistoryItem(BaseModel):
    payment_id: int
    date: datetime
    transaction_id: str
    amount: float
    payment_method: str
    status: str
    receipt_url: Optional[str]

class UpcomingDueItem(BaseModel):
    fee_id: int
    category: str
    amount: float
    due_date: date
    days_remaining: int

class ReceiptItem(BaseModel):
    receipt_number: str
    payment_date: datetime
    amount: float
    receipt_url: str

class FineItem(BaseModel):
    late_fee: float
    reason: str
    date: datetime

class CreateOrderRequest(BaseModel):
    student_id: int
    fee_id: int
    amount: float

class CreateOrderResponse(BaseModel):
    order_id: str
    amount: float
    currency: str

class VerifyPaymentRequest(BaseModel):
    student_id: int
    fee_id: int
    razorpay_payment_id: str
    razorpay_order_id: str
    razorpay_signature: str
