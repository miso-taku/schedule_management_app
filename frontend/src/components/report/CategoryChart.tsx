import type { CategorySummary } from '../../types';
import { CATEGORY_LABELS } from '../../types';
import { formatDuration } from '../../utils/format';

interface CategoryChartProps {
  data: CategorySummary[];
}

const categoryColors: Record<string, string> = {
  planning: 'bg-purple-500',
  design: 'bg-indigo-500',
  implementation: 'bg-blue-500',
  testing: 'bg-green-500',
  review: 'bg-yellow-500',
  debugging: 'bg-orange-500',
  research: 'bg-cyan-500',
  operation: 'bg-gray-500',
  meeting: 'bg-pink-500',
  other: 'bg-slate-500',
};

const CategoryChart = ({ data }: CategoryChartProps) => {
  // 時間が多い順にソート
  const sortedData = [...data].sort((a, b) => b.minutes - a.minutes);

  // 最大値を取得（バーの幅計算用）
  const maxMinutes = Math.max(...sortedData.map((d) => d.minutes), 1);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">カテゴリ別作業時間</h3>

      {sortedData.length === 0 ? (
        <p className="text-gray-500 text-center py-4">データがありません</p>
      ) : (
        <div className="space-y-3">
          {sortedData.map((item) => (
            <div key={item.category} className="flex items-center gap-3">
              {/* カテゴリ名 */}
              <div className="w-20 text-sm text-gray-700 truncate">
                {CATEGORY_LABELS[item.category]}
              </div>

              {/* バー */}
              <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                <div
                  className={`h-full ${categoryColors[item.category]} rounded-full transition-all duration-300`}
                  style={{ width: `${(item.minutes / maxMinutes) * 100}%` }}
                />
              </div>

              {/* 時間と割合 */}
              <div className="w-36 text-right text-sm">
                <span className="font-medium text-gray-800">{formatDuration(item.minutes)}</span>
                <span className="text-gray-500 ml-2">({item.percentage.toFixed(1)}%)</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryChart;
