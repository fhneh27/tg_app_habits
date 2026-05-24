from fastapi import APIRouter

from app.api.v1 import auth, streak

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(streak.router, prefix="/streak", tags=["streak"])
