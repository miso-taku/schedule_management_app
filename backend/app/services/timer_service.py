from datetime import datetime

from fastapi import HTTPException, status
from sqlmodel import Session, select

from app.models.task import Status, Task
from app.models.time_entry import TimeEntry
from app.schemas.timer import TimerStartResponse, TimerStopResponse
from app.services.task_service import TaskService


class TimerService:
    """タイマーサービス"""

    @staticmethod
    def start_timer(session: Session, task_id: str) -> TimerStartResponse:
        """タイマーを開始"""
        # タスクの存在確認
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="タスクが見つかりません",
            )

        # 他のタスクが計測中なら自動停止
        TimerService._stop_all_running_timers(session)

        # 新しいTimeEntryを作成
        time_entry = TimeEntry(
            task_id=task_id,
            started_at=datetime.now(),
        )
        session.add(time_entry)

        # タスクのステータスを進行中に変更
        if task.status == Status.NOT_STARTED:
            task.status = Status.IN_PROGRESS
            task.updated_at = datetime.now()
            session.add(task)

        session.commit()
        session.refresh(time_entry)

        return TimerStartResponse(
            task_id=task_id,
            time_entry_id=time_entry.id,
            started_at=time_entry.started_at,
        )

    @staticmethod
    def stop_timer(session: Session, task_id: str) -> TimerStopResponse:
        """タイマーを停止"""
        # タスクの存在確認
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="タスクが見つかりません",
            )

        # 計測中のTimeEntryを取得
        statement = select(TimeEntry).where(
            TimeEntry.task_id == task_id,
            TimeEntry.ended_at == None,  # noqa: E711
        )
        time_entry = session.exec(statement).first()

        if not time_entry:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="このタスクは計測中ではありません",
            )

        # 終了時刻とdurationを計算
        ended_at = datetime.now()
        duration_seconds = (ended_at - time_entry.started_at).total_seconds()
        duration_minutes = int(duration_seconds // 60)  # 秒以下切り捨て

        time_entry.ended_at = ended_at
        time_entry.duration_minutes = duration_minutes
        session.add(time_entry)

        # タスクの実績時間を更新
        TaskService.update_actual_minutes(session, task_id)
        session.refresh(task)

        session.commit()
        session.refresh(time_entry)

        return TimerStopResponse(
            task_id=task_id,
            time_entry_id=time_entry.id,
            started_at=time_entry.started_at,
            ended_at=ended_at,
            duration_minutes=duration_minutes,
            total_actual_minutes=task.actual_minutes,
        )

    @staticmethod
    def _stop_all_running_timers(session: Session) -> None:
        """全ての計測中タイマーを停止"""
        statement = select(TimeEntry).where(TimeEntry.ended_at == None)  # noqa: E711
        running_entries = session.exec(statement).all()

        for entry in running_entries:
            ended_at = datetime.now()
            duration_seconds = (ended_at - entry.started_at).total_seconds()
            duration_minutes = int(duration_seconds // 60)

            entry.ended_at = ended_at
            entry.duration_minutes = duration_minutes
            session.add(entry)

            # タスクの実績時間を更新
            TaskService.update_actual_minutes(session, entry.task_id)
