from fastapi import APIRouter
from app.core.config import settings

router = APIRouter()

@router.get("", summary="Application metadata")
def meta():
    return {
        "application_name": settings.app_name,
        "api_version": settings.api_version,
        "schema_version": settings.schema_version,
    }
