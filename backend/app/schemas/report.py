from datetime import date

from pydantic import BaseModel

from app.models.task import Category


class CategorySummary(BaseModel):
    """カテゴリ別集計"""
    category: Category
    minutes: int
    percentage: float


class WeeklyReportResponse(BaseModel):
    """週次レポートレスポンス"""
    week_start: date
    week_end: date
    total_minutes: int
    by_category: list[CategorySummary]
