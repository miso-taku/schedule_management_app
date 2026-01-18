import { useState } from 'react';
import type { Task } from '../../types';
import TaskItem from './TaskItem';
import TaskModal from './TaskModal';
import Button from '../common/Button';

interface TaskListProps {
  tasks: Task[];
  isLoading?: boolean;
}

const TaskList = ({ tasks, isLoading = false }: TaskListProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);

  const handleCreateClick = () => {
    setSelectedTask(undefined);
    setIsModalOpen(true);
  };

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
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">タスク一覧</h2>
        <Button onClick={handleCreateClick}>+ 新規タスク</Button>
      </div>

      {/* タスク一覧 */}
      {tasks.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>タスクがありません</p>
          <p className="text-sm mt-1">「+ 新規タスク」からタスクを作成してください</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onClick={() => handleTaskClick(task)} />
          ))}
        </div>
      )}

      {/* モーダル */}
      <TaskModal isOpen={isModalOpen} onClose={handleCloseModal} task={selectedTask} />
    </div>
  );
};

export default TaskList;
