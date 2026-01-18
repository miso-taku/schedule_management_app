from datetime import date, datetime, timedelta
from typing import Optional

from sqlmodel import Session, select

from app.models.task import Category, Task
from app.models.time_entry import TimeEntry
from app.schemas.report import CategorySummary, WeeklyReportResponse


class ReportService:
    """レポートサービス"""

    @staticmethod
    def get_weekly_report(
        session: Session, target_date: Optional[date] = None
    ) -> WeeklyReportResponse:
        """週次レポートを取得"""
        if target_date is None:
            target_date = date.today()

        # 週の開始日（月曜日）と終了日（日曜日）を計算
        week_start = ReportService._get_week_start(target_date)
        week_end = week_start + timedelta(days=6)

        # 対象期間のTimeEntryを取得
        start_datetime = datetime.combine(week_start, datetime.min.time())
        end_datetime = datetime.combine(week_end, datetime.max.time())

        statement = (
            select(TimeEntry, Task)
            .join(Task, TimeEntry.task_id == Task.id)
            .where(
                TimeEntry.started_at >= start_datetime,
                TimeEntry.started_at <= end_datetime,
            )
        )
        results = session.exec(statement).all()

        # カテゴリ別に集計
        category_minutes: dict[Category, int] = {}
        for time_entry, task in results:
            category = task.category
            if category not in category_minutes:
                category_minutes[category] = 0
            category_minutes[category] += time_entry.duration_minutes

        # 総時間
        total_minutes = sum(category_minutes.values())

        # カテゴリ別のサマリーを作成
        by_category: list[CategorySummary] = []
        for category, minutes in category_minutes.items():
            percentage = (minutes / total_minutes * 100) if total_minutes > 0 else 0
            by_category.append(
                CategorySummary(
                    category=category,
                    minutes=minutes,
                    percentage=round(percentage, 1),
                )
            )

        # 時間が多い順にソート
        by_category.sort(key=lambda x: x.minutes, reverse=True)

        return WeeklyReportResponse(
            week_start=week_start,
            week_end=week_end,
            total_minutes=total_minutes,
            by_category=by_category,
        )

    @staticmethod
    def _get_week_start(target_date: date) -> date:
        """指定日が含まれる週の月曜日を取得"""
        days_since_monday = target_date.weekday()
        return target_date - timedelta(days=days_since_monday)
