import { useEffect } from 'react';
import { useReport } from '../../hooks/useReport';
import { formatDuration, formatDateShort } from '../../utils/format';
import CategoryChart from './CategoryChart';
import Button from '../common/Button';

const WeeklyReport = () => {
  const {
    report,
    isLoading,
    error,
    fetchReport,
    goToPreviousWeek,
    goToNextWeek,
    canGoToNextWeek,
  } = useReport();

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error}</p>
        <Button onClick={() => fetchReport()} className="mt-4">
          再読み込み
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">週次レポート</h2>

        {/* 週切り替え */}
        <div className="flex items-center gap-3">
          <button
            onClick={goToPreviousWeek}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="前の週"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <span className="text-gray-800 font-medium min-w-[180px] text-center">
            {report ? (
              <>
                {formatDateShort(report.week_start)} 〜 {formatDateShort(report.week_end)}
              </>
            ) : (
              '---'
            )}
          </span>

          <button
            onClick={goToNextWeek}
            disabled={!canGoToNextWeek}
            className={`p-2 rounded-lg transition-colors ${
              canGoToNextWeek
                ? 'text-gray-600 hover:bg-gray-100'
                : 'text-gray-300 cursor-not-allowed'
            }`}
            title="次の週"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {report ? (
        <div className="space-y-6">
          {/* 総作業時間 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-sm text-gray-600 mb-1">総作業時間</h3>
            <p className="text-3xl font-bold text-gray-800">
              {formatDuration(report.total_minutes)}
            </p>
          </div>

          {/* カテゴリ別チャート */}
          <CategoryChart data={report.by_category} />
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p>データがありません</p>
        </div>
      )}
    </div>
  );
};

export default WeeklyReport;
