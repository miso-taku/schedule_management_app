import type { Task } from '../../types';
import Badge from '../common/Badge';
import TimerButton from '../timer/TimerButton';
import { formatDuration, formatDate } from '../../utils/format';

interface TaskItemProps {
  task: Task;
  onClick: () => void;
}

const TaskItem = ({ task, onClick }: TaskItemProps) => {
  const { title, estimated_minutes, actual_minutes, category, priority, due_date, is_running } = task;

  return (
    <div
      className={`bg-white border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer ${
        is_running ? 'border-red-300 bg-red-50' : 'border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* 左側: タイマーボタンとタスク情報 */}
        <div className="flex items-center gap-4 flex-1">
          <div onClick={(e) => e.stopPropagation()}>
            <TimerButton taskId={task.id} />
          </div>

          <div className="flex-1 min-w-0" onClick={onClick}>
            <h3 className="font-medium text-gray-800 truncate">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="category" category={category} />
              <Badge variant="priority" priority={priority} />
              <span className="text-sm text-gray-500">
                締切: {formatDate(due_date)}
              </span>
            </div>
          </div>
        </div>

        {/* 右側: 時間表示 */}
        <div className="text-right" onClick={onClick}>
          <div className="text-sm font-medium text-gray-800">
            {formatDuration(actual_minutes)} / {formatDuration(estimated_minutes)}
          </div>
          <div className="text-xs text-gray-500">実績 / 見積もり</div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
