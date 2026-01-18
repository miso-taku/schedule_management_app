from typing import Optional

from fastapi import APIRouter, Depends, status
from sqlmodel import Session

from app.core.database import get_session
from app.schemas.task import TaskCreate, TaskListResponse, TaskResponse, TaskUpdate
from app.services.task_service import TaskService

router = APIRouter()


@router.get("", response_model=TaskListResponse)
def get_tasks(
    task_status: Optional[str] = None,
    session: Session = Depends(get_session),
) -> TaskListResponse:
    """タスク一覧を取得"""
    tasks = TaskService.get_tasks(session, task_status)
    return TaskListResponse(tasks=tasks)


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    data: TaskCreate,
    session: Session = Depends(get_session),
) -> TaskResponse:
    """タスクを作成"""
    return TaskService.create_task(session, data)


@router.get("/{task_id}", response_model=TaskResponse)
def get_task(
    task_id: str,
    session: Session = Depends(get_session),
) -> TaskResponse:
    """タスク詳細を取得"""
    return TaskService.get_task(session, task_id)


@router.put("/{task_id}", response_model=TaskResponse)
def update_task(
    task_id: str,
    data: TaskUpdate,
    session: Session = Depends(get_session),
) -> TaskResponse:
    """タスクを更新"""
    return TaskService.update_task(session, task_id, data)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: str,
    session: Session = Depends(get_session),
) -> None:
    """タスクを削除"""
    TaskService.delete_task(session, task_id)
