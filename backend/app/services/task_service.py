from datetime import datetime
from typing import Optional

from fastapi import HTTPException, status
from sqlmodel import Session, select

from app.models.task import Status, Task
from app.models.time_entry import TimeEntry
from app.schemas.task import TaskCreate, TaskResponse, TaskUpdate


class TaskService:
    """タスクサービス"""

    @staticmethod
    def get_tasks(
        session: Session, task_status: Optional[str] = None
    ) -> list[TaskResponse]:
        """タスク一覧を取得"""
        statement = select(Task)

        if task_status:
            statement = statement.where(Task.status == task_status)

        tasks = session.exec(statement).all()

        # is_runningフラグを付与
        result = []
        for task in tasks:
            is_running = TaskService._is_task_running(session, task.id)
            task_response = TaskResponse.model_validate(task)
            task_response.is_running = is_running
            result.append(task_response)

        return result

    @staticmethod
    def get_task(session: Session, task_id: str) -> TaskResponse:
        """タスクを取得"""
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="タスクが見つかりません",
            )
        is_running = TaskService._is_task_running(session, task_id)
        task_response = TaskResponse.model_validate(task)
        task_response.is_running = is_running
        return task_response

    @staticmethod
    def create_task(session: Session, data: TaskCreate) -> TaskResponse:
        """タスクを作成"""
        task = Task(
            title=data.title,
            estimated_minutes=data.estimated_minutes,
            category=data.category,
            priority=data.priority,
            due_date=data.due_date,
        )
        session.add(task)
        session.commit()
        session.refresh(task)

        task_response = TaskResponse.model_validate(task)
        task_response.is_running = False
        return task_response

    @staticmethod
    def update_task(session: Session, task_id: str, data: TaskUpdate) -> TaskResponse:
        """タスクを更新"""
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="タスクが見つかりません",
            )

        update_data = data.model_dump(exclude_unset=True)

        # ステータスが完了に変更された場合、completed_atを設定
        if "status" in update_data:
            new_status = update_data["status"]
            if new_status == Status.COMPLETED and task.status != Status.COMPLETED:
                task.completed_at = datetime.now()
            elif new_status != Status.COMPLETED and task.status == Status.COMPLETED:
                task.completed_at = None

        for key, value in update_data.items():
            setattr(task, key, value)

        task.updated_at = datetime.now()
        session.add(task)
        session.commit()
        session.refresh(task)

        is_running = TaskService._is_task_running(session, task_id)
        task_response = TaskResponse.model_validate(task)
        task_response.is_running = is_running
        return task_response

    @staticmethod
    def delete_task(session: Session, task_id: str) -> None:
        """タスクを削除"""
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="タスクが見つかりません",
            )

        # 計測中のタスクは削除不可
        if TaskService._is_task_running(session, task_id):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="計測中のタスクは削除できません。タイマーを停止してから削除してください。",
            )

        session.delete(task)
        session.commit()

    @staticmethod
    def _is_task_running(session: Session, task_id: str) -> bool:
        """タスクが計測中かどうかを判定"""
        statement = select(TimeEntry).where(
            TimeEntry.task_id == task_id,
            TimeEntry.ended_at == None,  # noqa: E711
        )
        running_entry = session.exec(statement).first()
        return running_entry is not None

    @staticmethod
    def update_actual_minutes(session: Session, task_id: str) -> None:
        """タスクの実績時間を更新"""
        task = session.get(Task, task_id)
        if not task:
            return

        # TimeEntryのduration_minutesを合計
        statement = select(TimeEntry).where(TimeEntry.task_id == task_id)
        entries = session.exec(statement).all()
        total_minutes = sum(entry.duration_minutes for entry in entries)

        task.actual_minutes = total_minutes
        task.updated_at = datetime.now()
        session.add(task)
        session.commit()
