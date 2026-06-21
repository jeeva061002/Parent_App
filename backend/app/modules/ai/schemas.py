from pydantic import BaseModel
from typing import Optional

class ChatRequest(BaseModel):
    message: str
    student_id: Optional[int] = None
    language: Optional[str] = "English"

class ChatResponse(BaseModel):
    response: str
    detected_language: str
    context_used: bool
