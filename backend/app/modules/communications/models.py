from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Text, Enum
from sqlalchemy.orm import relationship
import datetime
import enum
from app.config.db import Base
from app.modules.auth.models import Parent

class ChatMessageType(str, enum.Enum):
    TEACHER = "TEACHER"
    ADMIN = "ADMIN"

class ChatMessage(Base):
    __tablename__ = "chat_messages"
    id = Column(Integer, primary_key=True, index=True)
    sender_type = Column(String(50)) # 'PARENT', 'TEACHER', 'ADMIN'
    sender_id = Column(Integer)
    receiver_type = Column(String(50)) # 'PARENT', 'TEACHER', 'ADMIN'
    receiver_id = Column(Integer)
    message = Column(Text)
    attachment_url = Column(String(255), nullable=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    is_read = Column(Boolean, default=False)
    chat_type = Column(Enum(ChatMessageType))

class Announcement(Base):
    __tablename__ = "announcements"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255))
    content = Column(Text)
    date_posted = Column(DateTime, default=datetime.datetime.utcnow)
    posted_by = Column(String(100)) # e.g. "Principal", "Admin"
    is_active = Column(Boolean, default=True)

class Circular(Base):
    __tablename__ = "circulars"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255))
    description = Column(Text)
    date_issued = Column(DateTime, default=datetime.datetime.utcnow)
    attachment_url = Column(String(255), nullable=True)

class SchoolEvent(Base):
    __tablename__ = "school_events"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255))
    description = Column(Text)
    event_date = Column(DateTime)
    location = Column(String(255), nullable=True)

class AlertPreference(Base):
    __tablename__ = "alert_preferences"
    id = Column(Integer, primary_key=True, index=True)
    parent_id = Column(Integer, ForeignKey("parents.parent_id"))
    push_enabled = Column(Boolean, default=True)
    sms_enabled = Column(Boolean, default=True)
    email_enabled = Column(Boolean, default=True)
    
    parent = relationship("Parent")

class CommunicationLog(Base):
    __tablename__ = "communication_logs"
    id = Column(Integer, primary_key=True, index=True)
    parent_id = Column(Integer, ForeignKey("parents.parent_id"))
    type = Column(String(50)) # 'PUSH', 'SMS', 'EMAIL'
    title = Column(String(255))
    message = Column(Text)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String(50), default="SENT") # 'SENT', 'FAILED'
    
    parent = relationship("Parent")
