import { useState } from 'react';
import type { Task } from '../../types';
import Badge from '../common/Badge';
import TaskModal from './TaskModal';
import { formatDuration, formatDate, calculateAccuracy, formatAccuracy } from '../../utils/format';

interface CompletedTaskListProps {
  tasks: Task[];
  isLoading?: boolean;
}

interface CompletedTaskItemProps {
  task: Task;
  onClick: () => void;
}

const CompletedTaskItem = ({ task, onClick }: CompletedTaskItemProps) => {
  const { title, estimated_minutes, actual_minutes, category, completed_at } = task;
  const accuracy = calculateAccuracy(actual_minutes, estimated_minutes);

  return (
    <div
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        {/* 左側: タスク情報 */}
        <div className="flex items-center gap-4 flex-1">
          {/* チェックマーク */}
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-800 truncate">{title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="category" category={category} />
              <span className="text-sm text-gray-500">
                完了: {formatDate(completed_at)}
              </span>
              <span className={`text-sm font-medium ${
                accuracy > 1.2 ? 'text-red-600' : accuracy < 0.8 ? 'text-blue-600' : 'text-green-600'
              }`}>
                精度: {formatAccuracy(accuracy)}
              </span>
            </div>
          </div>
        </div>

        {/* 右側: 時間表示 */}
        <div className="text-right">
          <div className="text-sm font-medium text-gray-800">
            {formatDuration(actual_minutes)} / {formatDuration(estimated_minutes)}
          </div>
          <div className="text-xs text-gray-500">実績 / 見積もり</div>
        </div>
      </div>
    </div>
  );
};

const CompletedTaskList = ({ tasks, isLoading = false }: CompletedTaskListProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(undefined);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      {/* ヘッダー */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">完了タスク</h2>
      </div>

      {/* タスク一覧 */}
      {tasks.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>完了したタスクはありません</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <CompletedTaskItem key={task.id} task={task} onClick={() => handleTaskClick(task)} />
          ))}
        </div>
      )}

      {/* モーダル */}
      <TaskModal isOpen={isModalOpen} onClose={handleCloseModal} task={selectedTask} />
    </div>
  );
};

export default CompletedTaskList;
