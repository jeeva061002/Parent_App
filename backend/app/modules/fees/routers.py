from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.config.db import get_db
from app.modules.fees.services import FeesService
from app.modules.fees.schemas import (
    FeeSummaryResponse, FeeBreakdownItem, PaymentHistoryItem,
    UpcomingDueItem, ReceiptItem, FineItem, CreateOrderRequest,
    CreateOrderResponse, VerifyPaymentRequest
)

router = APIRouter(
    prefix="/fees",
    tags=["Fees"]
)

@router.get("/summary/{student_id}", response_model=FeeSummaryResponse)
def get_fee_summary(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_summary(student_id)

@router.get("/breakdown/{student_id}", response_model=List[FeeBreakdownItem])
def get_fee_breakdown(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_breakdown(student_id)

@router.get("/history/{student_id}", response_model=List[PaymentHistoryItem])
def get_payment_history(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_history(student_id)

@router.get("/upcoming/{student_id}", response_model=List[UpcomingDueItem])
def get_upcoming_dues(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_upcoming(student_id)

@router.get("/receipts/{student_id}", response_model=List[ReceiptItem])
def get_receipts(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_receipts(student_id)

@router.get("/fines/{student_id}", response_model=List[FineItem])
def get_fines(student_id: int, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.get_fines(student_id)

@router.post("/create-order", response_model=CreateOrderResponse)
def create_order(req: CreateOrderRequest, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.create_order(req.student_id, req.fee_id, req.amount)

@router.post("/verify-payment")
def verify_payment(req: VerifyPaymentRequest, db: Session = Depends(get_db)):
    service = FeesService(db)
    return service.verify_payment(
        req.student_id, req.fee_id, req.razorpay_payment_id,
        req.razorpay_order_id, req.razorpay_signature
    )
