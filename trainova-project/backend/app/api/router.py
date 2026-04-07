from fastapi import APIRouter
from app.api.routes_auth import router as auth_router
from app.api.routes_app import router as app_router

api_router = APIRouter()
api_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])
api_router.include_router(app_router, prefix="/app", tags=["Dashboard"])