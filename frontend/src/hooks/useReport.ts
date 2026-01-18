import { useState, useCallback } from 'react';
import type { WeeklyReport } from '../types';
import { reportApi } from '../api/client';
import { getWeekStart } from '../utils/format';

interface UseReportResult {
  report: WeeklyReport | null;
  isLoading: boolean;
  error: string | null;
  currentDate: Date;
  fetchReport: (date?: Date) => Promise<void>;
  goToPreviousWeek: () => void;
  goToNextWeek: () => void;
  canGoToNextWeek: boolean;
}

/**
 * 週次レポートを取得・操作するカスタムフック
 */
export const useReport = (): UseReportResult => {
  const [report, setReport] = useState<WeeklyReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  const fetchReport = useCallback(async (date?: Date) => {
    try {
      setIsLoading(true);
      setError(null);

      const targetDate = date || new Date();
      const dateString = targetDate.toISOString().split('T')[0];

      const data = await reportApi.getWeeklyReport(dateString);
      setReport(data);

      if (date) {
        setCurrentDate(date);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'レポートの取得に失敗しました';
      setError(message);
      console.error('Failed to fetch report:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const goToPreviousWeek = useCallback(() => {
    const weekStart = getWeekStart(currentDate);
    const previousWeek = new Date(weekStart);
    previousWeek.setDate(previousWeek.getDate() - 7);
    setCurrentDate(previousWeek);
    fetchReport(previousWeek);
  }, [currentDate, fetchReport]);

  const goToNextWeek = useCallback(() => {
    const weekStart = getWeekStart(currentDate);
    const nextWeek = new Date(weekStart);
    nextWeek.setDate(nextWeek.getDate() + 7);

    // 未来の週には移動しない
    const today = new Date();
    const todayWeekStart = getWeekStart(today);
    if (nextWeek > todayWeekStart) {
      return;
    }

    setCurrentDate(nextWeek);
    fetchReport(nextWeek);
  }, [currentDate, fetchReport]);

  // 今週より先には移動できない
  const canGoToNextWeek = useCallback(() => {
    const weekStart = getWeekStart(currentDate);
    const today = new Date();
    const todayWeekStart = getWeekStart(today);

    const nextWeek = new Date(weekStart);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return nextWeek <= todayWeekStart;
  }, [currentDate])();

  return {
    report,
    isLoading,
    error,
    currentDate,
    fetchReport,
    goToPreviousWeek,
    goToNextWeek,
    canGoToNextWeek,
  };
};
