from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.session import get_db

router = APIRouter()

@router.get("", summary="Health check")
async def health(db=Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {
            "api": "ok",
            "database": "ok",
            "application_name": settings.app_name,
            "api_version": settings.api_version,
        }
    except SQLAlchemyError:
        return {"api": "ok", "database": "unavailable"}
