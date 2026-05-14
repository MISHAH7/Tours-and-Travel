from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from database import get_db
from models import User, UserRole, AppRole
from auth_utils import require_admin

router = APIRouter()

class RoleUpdate(BaseModel):
    role: str

def user_to_dict(u: User):
    roles = [r.role.value for r in u.roles]
    return {"id": str(u.id), "email": u.email, "full_name": u.full_name,
            "role": roles[0] if roles else "user", "created_at": u.created_at.isoformat() if u.created_at else None}

@router.get("/")
def list_users(admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.created_at.desc()).all()
    return [user_to_dict(u) for u in users]

@router.put("/{user_id}/role")
def update_role(user_id: str, req: RoleUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    db.query(UserRole).filter(UserRole.user_id == user.id).delete()
    if req.role != "user":
        db.add(UserRole(user_id=user.id, role=AppRole(req.role)))
    else:
        db.add(UserRole(user_id=user.id, role=AppRole.user))
    db.commit()
    db.refresh(user)
    return user_to_dict(user)
