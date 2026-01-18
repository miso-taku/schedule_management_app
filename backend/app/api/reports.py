from datetime import date
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlmodel import Session

from app.core.database import get_session
from app.schemas.report import WeeklyReportResponse
from app.services.report_service import ReportService

router = APIRouter()


@router.get("/weekly", response_model=WeeklyReportResponse)
def get_weekly_report(
    target_date: Optional[date] = Query(None, alias="date"),
    session: Session = Depends(get_session),
) -> WeeklyReportResponse:
    """週次レポートを取得"""
    return ReportService.get_weekly_report(session, target_date)
