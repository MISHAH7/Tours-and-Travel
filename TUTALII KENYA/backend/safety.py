from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from database import get_db
from models import SafetyAlert, User
from auth_utils import require_admin

router = APIRouter()

class SafetyCreate(BaseModel):
    county: str
    alert_type: str
    severity: str = "medium"
    title: str
    description: Optional[str] = None

class SafetyUpdate(BaseModel):
    county: Optional[str] = None
    alert_type: Optional[str] = None
    severity: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    is_active: Optional[str] = None

def alert_to_dict(a: SafetyAlert):
    return {"id": str(a.id), "county": a.county, "alert_type": a.alert_type, "severity": a.severity,
            "title": a.title, "description": a.description, "is_active": a.is_active,
            "created_at": a.created_at.isoformat() if a.created_at else None}

@router.get("/")
def list_alerts(county: Optional[str] = None, db: Session = Depends(get_db)):
    q = db.query(SafetyAlert)
    if county:
        q = q.filter(SafetyAlert.county == county)
    return [alert_to_dict(a) for a in q.order_by(SafetyAlert.created_at.desc()).all()]

@router.post("/")
def create_alert(req: SafetyCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    alert = SafetyAlert(**req.model_dump(), created_by=admin.id)
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert_to_dict(alert)

@router.put("/{alert_id}")
def update_alert(alert_id: str, req: SafetyUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    alert = db.query(SafetyAlert).filter(SafetyAlert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    for key, val in req.model_dump(exclude_unset=True).items():
        setattr(alert, key, val)
    db.commit()
    db.refresh(alert)
    return alert_to_dict(alert)

@router.delete("/{alert_id}")
def delete_alert(alert_id: str, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    alert = db.query(SafetyAlert).filter(SafetyAlert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    db.delete(alert)
    db.commit()
    return {"message": "Alert deleted"}
