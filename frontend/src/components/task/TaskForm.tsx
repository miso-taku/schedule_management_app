import { useState, useEffect, type FormEvent } from 'react';
import type { Task, TaskCreate, TaskUpdate, Category, Priority, Status } from '../../types';
import { CATEGORIES, CATEGORY_LABELS, PRIORITIES, PRIORITY_LABELS, STATUSES, STATUS_LABELS } from '../../types';
import Button from '../common/Button';

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: TaskCreate | TaskUpdate) => Promise<void>;
  onCancel: () => void;
  onDelete?: () => void;
  isLoading?: boolean;
}

interface FormErrors {
  title?: string;
  estimated_minutes?: string;
}

const TaskForm = ({ task, onSubmit, onCancel, onDelete, isLoading = false }: TaskFormProps) => {
  const isEditing = !!task;

  const [title, setTitle] = useState(task?.title || '');
  const [estimatedMinutes, setEstimatedMinutes] = useState(task?.estimated_minutes?.toString() || '60');
  const [actualMinutes, setActualMinutes] = useState(task?.actual_minutes?.toString() || '0');
  const [category, setCategory] = useState<Category>(task?.category || 'implementation');
  const [priority, setPriority] = useState<Priority>(task?.priority || 'medium');
  const [dueDate, setDueDate] = useState(task?.due_date || '');
  const [status, setStatus] = useState<Status>(task?.status || 'not_started');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setEstimatedMinutes(task.estimated_minutes.toString());
      setActualMinutes(task.actual_minutes.toString());
      setCategory(task.category);
      setPriority(task.priority);
      setDueDate(task.due_date || '');
      setStatus(task.status);
    }
  }, [task]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!title.trim()) {
      newErrors.title = 'タスク名は必須です';
    } else if (title.length > 100) {
      newErrors.title = 'タスク名は100文字以内で入力してください';
    }

    const estimated = parseInt(estimatedMinutes, 10);
    if (isNaN(estimated) || estimated < 1 || estimated > 9999) {
      newErrors.estimated_minutes = '見積もり時間は1〜9999分で入力してください';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const data: TaskCreate | TaskUpdate = {
      title: title.trim(),
      estimated_minutes: parseInt(estimatedMinutes, 10),
      category,
      priority,
      due_date: dueDate || null,
    };

    if (isEditing) {
      (data as TaskUpdate).actual_minutes = parseInt(actualMinutes, 10);
      (data as TaskUpdate).status = status;
    }

    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* タスク名 */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          タスク名 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="タスク名を入力"
        />
        {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
      </div>

      {/* 見積もり時間 */}
      <div>
        <label htmlFor="estimated_minutes" className="block text-sm font-medium text-gray-700 mb-1">
          見積もり時間 <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            id="estimated_minutes"
            value={estimatedMinutes}
            onChange={(e) => setEstimatedMinutes(e.target.value)}
            className={`w-24 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.estimated_minutes ? 'border-red-500' : 'border-gray-300'
            }`}
            min={1}
            max={9999}
          />
          <span className="text-gray-600">分</span>
        </div>
        {errors.estimated_minutes && (
          <p className="text-red-600 text-sm mt-1">{errors.estimated_minutes}</p>
        )}
      </div>

      {/* 実績時間（編集時のみ） */}
      {isEditing && (
        <div>
          <label htmlFor="actual_minutes" className="block text-sm font-medium text-gray-700 mb-1">
            実績時間
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              id="actual_minutes"
              value={actualMinutes}
              onChange={(e) => setActualMinutes(e.target.value)}
              className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min={0}
              max={9999}
            />
            <span className="text-gray-600">分</span>
          </div>
        </div>
      )}

      {/* カテゴリ */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          カテゴリ <span className="text-red-500">*</span>
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* 優先度 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          優先度 <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-4">
          {PRIORITIES.map((p) => (
            <label key={p} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="priority"
                value={p}
                checked={priority === p}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="text-blue-500 focus:ring-blue-500"
              />
              <span className="text-gray-700">{PRIORITY_LABELS[p]}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 締切 */}
      <div>
        <label htmlFor="due_date" className="block text-sm font-medium text-gray-700 mb-1">
          締切
        </label>
        <input
          type="date"
          id="due_date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* ステータス（編集時のみ） */}
      {isEditing && (
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
            ステータス
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* ボタン */}
      <div className="flex justify-between pt-4">
        <div>
          {isEditing && onDelete && (
            <Button type="button" variant="danger" onClick={onDelete} disabled={isLoading}>
              削除
            </Button>
          )}
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
            キャンセル
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {isEditing ? '保存' : '作成'}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
