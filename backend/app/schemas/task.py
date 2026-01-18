from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field

from app.models.task import Category, Priority, Status


class TaskCreate(BaseModel):
    """タスク作成リクエスト"""
    title: str = Field(..., min_length=1, max_length=100)
    estimated_minutes: int = Field(..., ge=1, le=9999)
    category: Category
    priority: Priority = Priority.MEDIUM
    due_date: Optional[date] = None


class TaskUpdate(BaseModel):
    """タスク更新リクエスト"""
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    estimated_minutes: Optional[int] = Field(None, ge=1, le=9999)
    actual_minutes: Optional[int] = Field(None, ge=0, le=9999)
    category: Optional[Category] = None
    priority: Optional[Priority] = None
    due_date: Optional[date] = None
    status: Optional[Status] = None


class TaskResponse(BaseModel):
    """タスクレスポンス"""
    id: str
    title: str
    estimated_minutes: int
    actual_minutes: int
    category: Category
    priority: Priority
    due_date: Optional[date]
    status: Status
    created_at: datetime
    updated_at: datetime
    completed_at: Optional[datetime]
    is_running: bool = False

    model_config = {"from_attributes": True}


class TaskListResponse(BaseModel):
    """タスク一覧レスポンス"""
    tasks: list[TaskResponse]
