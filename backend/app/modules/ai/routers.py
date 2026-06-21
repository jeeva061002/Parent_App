from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from app.config.db import get_db
from .schemas import ChatRequest, ChatResponse
from .services import AIService

router = APIRouter(prefix="/ai", tags=["AI Assistant"])

@router.post("/chat", response_model=ChatResponse)
def ai_chat(req: ChatRequest, db: Session = Depends(get_db)):
    service = AIService(db)
    return service.process_chat(req)

@router.post("/upload-pdf")
async def upload_knowledge_pdf(file: UploadFile = File(...), db: Session = Depends(get_db)):
    service = AIService(db)
    content = await file.read()
    result = service.process_pdf_upload(content, file.filename)
    return {"message": result}
