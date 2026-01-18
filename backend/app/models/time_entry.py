from datetime import datetime
from typing import TYPE_CHECKING, Optional
from uuid import uuid4

from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.models.task import Task


class TimeEntry(SQLModel, table=True):
    """時間エントリモデル"""
    __tablename__ = "time_entry"

    id: str = Field(default_factory=lambda: str(uuid4()), primary_key=True)
    task_id: str = Field(foreign_key="task.id", index=True)
    started_at: datetime = Field(default_factory=datetime.now, index=True)
    ended_at: Optional[datetime] = Field(default=None)
    duration_minutes: int = Field(default=0)

    # リレーション
    task: Optional["Task"] = Relationship(back_populates="time_entries")
