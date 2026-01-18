from fastapi import APIRouter

from app.api.reports import router as reports_router
from app.api.tasks import router as tasks_router
from app.api.timer import router as timer_router

api_router = APIRouter(prefix="/api")

api_router.include_router(tasks_router, prefix="/tasks", tags=["tasks"])
api_router.include_router(timer_router, prefix="/tasks", tags=["timer"])
api_router.include_router(reports_router, prefix="/reports", tags=["reports"])
