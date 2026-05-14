from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from database import get_db
from models import Event, EventStatus, User
from auth_utils import get_current_user, require_admin, get_optional_user
import uuid

router = APIRouter()

class EventCreate(BaseModel):
    title: str
    description: Optional[str] = None
    type: str
    county: str
    location: str
    date_start: datetime
    date_end: Optional[datetime] = None
    status: str = "draft"
    attendees: int = 0
    image_url: Optional[str] = None

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    type: Optional[str] = None
    county: Optional[str] = None
    location: Optional[str] = None
    date_start: Optional[datetime] = None
    date_end: Optional[datetime] = None
    status: Optional[str] = None
    attendees: Optional[int] = None
    image_url: Optional[str] = None

def event_to_dict(e: Event):
    return {"id": str(e.id), "title": e.title, "description": e.description, "type": e.type,
            "county": e.county, "location": e.location, "date_start": e.date_start.isoformat() if e.date_start else None,
            "date_end": e.date_end.isoformat() if e.date_end else None, "status": e.status.value if e.status else "draft",
            "attendees": e.attendees, "image_url": e.image_url, "created_at": e.created_at.isoformat() if e.created_at else None}

@router.get("/")
def list_events(status: Optional[str] = None, county: Optional[str] = None, db: Session = Depends(get_db)):
    q = db.query(Event)
    if status:
        q = q.filter(Event.status == status)
    if county:
        q = q.filter(Event.county == county)
    events = q.order_by(Event.date_start.desc()).all()
    return [event_to_dict(e) for e in events]

@router.get("/{event_id}")
def get_event(event_id: str, db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event_to_dict(event)

@router.post("/")
def create_event(req: EventCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    event = Event(**req.model_dump(), created_by=admin.id)
    db.add(event)
    db.commit()
    db.refresh(event)
    return event_to_dict(event)

@router.put("/{event_id}")
def update_event(event_id: str, req: EventUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    for key, val in req.model_dump(exclude_unset=True).items():
        setattr(event, key, val)
    db.commit()
    db.refresh(event)
    return event_to_dict(event)

@router.delete("/{event_id}")
def delete_event(event_id: str, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    db.delete(event)
    db.commit()
    return {"message": "Event deleted"}
