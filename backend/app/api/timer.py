from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.core.database import get_session
from app.schemas.timer import TimerStartResponse, TimerStopResponse
from app.services.timer_service import TimerService

router = APIRouter()


@router.post("/{task_id}/start", response_model=TimerStartResponse)
def start_timer(
    task_id: str,
    session: Session = Depends(get_session),
) -> TimerStartResponse:
    """タイマーを開始"""
    return TimerService.start_timer(session, task_id)


@router.post("/{task_id}/stop", response_model=TimerStopResponse)
def stop_timer(
    task_id: str,
    session: Session = Depends(get_session),
) -> TimerStopResponse:
    """タイマーを停止"""
    return TimerService.stop_timer(session, task_id)
