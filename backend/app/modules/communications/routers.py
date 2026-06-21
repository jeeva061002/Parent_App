from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.config.db import get_db
from . import models, schemas

router = APIRouter(prefix="/communications", tags=["Communications"])

# 1. Chat
@router.get("/chat/{chat_type}", response_model=List[schemas.ChatMessageResponse])
def get_chat_history(chat_type: str, db: Session = Depends(get_db)):
    # Assuming parent_id = 1 for demo purposes
    parent_id = 1
    messages = db.query(models.ChatMessage).filter(
        models.ChatMessage.chat_type == chat_type,
        (models.ChatMessage.sender_type == "PARENT") | (models.ChatMessage.receiver_type == "PARENT"),
        (models.ChatMessage.sender_id == parent_id) | (models.ChatMessage.receiver_id == parent_id)
    ).order_by(models.ChatMessage.timestamp.asc()).all()
    return messages

@router.post("/chat", response_model=schemas.ChatMessageResponse)
def send_chat_message(chat: schemas.ChatMessageCreate, db: Session = Depends(get_db)):
    parent_id = 1
    new_message = models.ChatMessage(
        sender_type="PARENT",
        sender_id=parent_id,
        receiver_type=chat.chat_type,
        receiver_id=1, # Default admin/teacher id for demo
        message=chat.message,
        attachment_url=chat.attachment_url,
        chat_type=chat.chat_type
    )
    db.add(new_message)
    db.commit()
    db.refresh(new_message)
    return new_message

# 2. Announcements
@router.get("/announcements", response_model=List[schemas.AnnouncementResponse])
def get_announcements(db: Session = Depends(get_db)):
    return db.query(models.Announcement).filter(models.Announcement.is_active == True).order_by(models.Announcement.date_posted.desc()).all()

# 3. Circulars
@router.get("/circulars", response_model=List[schemas.CircularResponse])
def get_circulars(db: Session = Depends(get_db)):
    return db.query(models.Circular).order_by(models.Circular.date_issued.desc()).all()

# 4. Events
@router.get("/events", response_model=List[schemas.EventResponse])
def get_events(db: Session = Depends(get_db)):
    return db.query(models.SchoolEvent).order_by(models.SchoolEvent.event_date.asc()).all()

# 5. Alert Preferences
@router.get("/preferences", response_model=schemas.AlertPreferenceResponse)
def get_preferences(db: Session = Depends(get_db)):
    parent_id = 1
    pref = db.query(models.AlertPreference).filter(models.AlertPreference.parent_id == parent_id).first()
    if not pref:
        pref = models.AlertPreference(parent_id=parent_id)
        db.add(pref)
        db.commit()
        db.refresh(pref)
    return pref

@router.put("/preferences", response_model=schemas.AlertPreferenceResponse)
def update_preferences(prefs: schemas.AlertPreferenceUpdate, db: Session = Depends(get_db)):
    parent_id = 1
    db_pref = db.query(models.AlertPreference).filter(models.AlertPreference.parent_id == parent_id).first()
    if not db_pref:
        db_pref = models.AlertPreference(parent_id=parent_id)
        db.add(db_pref)
    
    if prefs.push_enabled is not None: db_pref.push_enabled = prefs.push_enabled
    if prefs.sms_enabled is not None: db_pref.sms_enabled = prefs.sms_enabled
    if prefs.email_enabled is not None: db_pref.email_enabled = prefs.email_enabled
    
    db.commit()
    db.refresh(db_pref)
    return db_pref

# 6. Push / Communication Logs
@router.get("/logs", response_model=List[schemas.CommunicationLogResponse])
def get_communication_logs(db: Session = Depends(get_db)):
    parent_id = 1
    return db.query(models.CommunicationLog).filter(models.CommunicationLog.parent_id == parent_id).order_by(models.CommunicationLog.timestamp.desc()).all()
