import { useState } from 'react';
import type { Task, TaskCreate, TaskUpdate } from '../../types';
import Modal from '../common/Modal';
import TaskForm from './TaskForm';
import ConfirmDialog from '../common/ConfirmDialog';
import { useTasks } from '../../hooks/useTasks';
import { useTaskContext } from '../../contexts/TaskContext';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task?: Task;
}

const TaskModal = ({ isOpen, onClose, task }: TaskModalProps) => {
  const { createTask, updateTask, deleteTask } = useTasks();
  const { runningTaskId } = useTaskContext();
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isEditing = !!task;
  const title = isEditing ? 'タスク編集' : '新規タスク';

  const handleSubmit = async (data: TaskCreate | TaskUpdate) => {
    try {
      setIsLoading(true);
      if (isEditing && task) {
        await updateTask(task.id, data as TaskUpdate);
      } else {
        await createTask(data as TaskCreate);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteClick = () => {
    if (task && runningTaskId === task.id) {
      setDeleteError('計測中のタスクは削除できません。タイマーを停止してから削除してください。');
      return;
    }
    setDeleteError(null);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!task) return;

    try {
      setIsLoading(true);
      await deleteTask(task.id);
      setShowDeleteConfirm(false);
      onClose();
    } catch (error) {
      console.error('Failed to delete task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={title}>
        {deleteError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {deleteError}
          </div>
        )}
        <TaskForm
          task={task}
          onSubmit={handleSubmit}
          onCancel={onClose}
          onDelete={isEditing ? handleDeleteClick : undefined}
          isLoading={isLoading}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteConfirm}
        title="タスクの削除"
        message={`「${task?.title}」を削除しますか？この操作は取り消せません。`}
        confirmLabel="削除"
        isLoading={isLoading}
        variant="danger"
      />
    </>
  );
};

export default TaskModal;
