from datetime import datetime

from pydantic import BaseModel


class TimerStartResponse(BaseModel):
    """タイマー開始レスポンス"""
    task_id: str
    time_entry_id: str
    started_at: datetime


class TimerStopResponse(BaseModel):
    """タイマー停止レスポンス"""
    task_id: str
    time_entry_id: str
    started_at: datetime
    ended_at: datetime
    duration_minutes: int
    total_actual_minutes: int
