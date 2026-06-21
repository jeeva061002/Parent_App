from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ChatMessageBase(BaseModel):
    message: str
    attachment_url: Optional[str] = None
    chat_type: str # 'TEACHER' or 'ADMIN'

class ChatMessageCreate(ChatMessageBase):
    pass

class ChatMessageResponse(ChatMessageBase):
    id: int
    sender_type: str
    sender_id: int
    receiver_type: str
    receiver_id: int
    timestamp: datetime
    is_read: bool

    class Config:
        from_attributes = True

class AnnouncementResponse(BaseModel):
    id: int
    title: str
    content: str
    date_posted: datetime
    posted_by: str
    is_active: bool

    class Config:
        from_attributes = True

class CircularResponse(BaseModel):
    id: int
    title: str
    description: str
    date_issued: datetime
    attachment_url: Optional[str] = None

    class Config:
        from_attributes = True

class EventResponse(BaseModel):
    id: int
    title: str
    description: str
    event_date: datetime
    location: Optional[str] = None

    class Config:
        from_attributes = True

class AlertPreferenceUpdate(BaseModel):
    push_enabled: Optional[bool] = None
    sms_enabled: Optional[bool] = None
    email_enabled: Optional[bool] = None

class AlertPreferenceResponse(BaseModel):
    id: int
    push_enabled: bool
    sms_enabled: bool
    email_enabled: bool

    class Config:
        from_attributes = True

class CommunicationLogResponse(BaseModel):
    id: int
    type: str
    title: str
    message: str
    timestamp: datetime
    status: str

    class Config:
        from_attributes = True
