from datetime import date, datetime
from enum import Enum
from typing import TYPE_CHECKING, Optional
from uuid import uuid4

from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.models.time_entry import TimeEntry


class Category(str, Enum):
    """カテゴリ"""
    PLANNING = "planning"
    DESIGN = "design"
    IMPLEMENTATION = "implementation"
    TESTING = "testing"
    REVIEW = "review"
    DEBUGGING = "debugging"
    RESEARCH = "research"
    OPERATION = "operation"
    MEETING = "meeting"
    OTHER = "other"


class Priority(str, Enum):
    """優先度"""
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"


class Status(str, Enum):
    """ステータス"""
    NOT_STARTED = "not_started"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class Task(SQLModel, table=True):
    """タスクモデル"""
    __tablename__ = "task"

    id: str = Field(default_factory=lambda: str(uuid4()), primary_key=True)
    title: str = Field(max_length=100)
    estimated_minutes: int
    actual_minutes: int = Field(default=0)
    category: Category
    priority: Priority = Field(default=Priority.MEDIUM)
    due_date: Optional[date] = Field(default=None)
    status: Status = Field(default=Status.NOT_STARTED)
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)
    completed_at: Optional[datetime] = Field(default=None)

    # リレーション
    time_entries: list["TimeEntry"] = Relationship(
        back_populates="task",
        sa_relationship_kwargs={"cascade": "all, delete-orphan"},
    )
