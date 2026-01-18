import { useMemo } from 'react';
import { useTaskContext } from '../contexts/TaskContext';
import type { Task, Status } from '../types';

interface UseTasksResult {
  tasks: Task[];
  incompleteTasks: Task[];
  completedTasks: Task[];
  isLoading: boolean;
  error: string | null;
  createTask: typeof useTaskContext extends () => infer R
    ? R extends { createTask: infer C }
      ? C
      : never
    : never;
  updateTask: typeof useTaskContext extends () => infer R
    ? R extends { updateTask: infer U }
      ? U
      : never
    : never;
  deleteTask: typeof useTaskContext extends () => infer R
    ? R extends { deleteTask: infer D }
      ? D
      : never
    : never;
  fetchTasks: typeof useTaskContext extends () => infer R
    ? R extends { fetchTasks: infer F }
      ? F
      : never
    : never;
  clearError: () => void;
}

/**
 * タスクの優先度でソート（高→中→低）
 */
const priorityOrder: Record<string, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

/**
 * タスクをソートする関数
 * 優先度（高→中→低）でソートし、同一優先度内は締切日昇順（締切なしは最後）
 */
const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // 優先度でソート
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;

    // 同一優先度の場合、締切日でソート
    if (a.due_date === null && b.due_date === null) return 0;
    if (a.due_date === null) return 1;
    if (b.due_date === null) return -1;
    return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
  });
};

/**
 * タスク一覧を取得・操作するカスタムフック
 */
export const useTasks = (): UseTasksResult => {
  const { tasks, isLoading, error, createTask, updateTask, deleteTask, fetchTasks, clearError } =
    useTaskContext();

  // 未完了タスク（未着手・進行中）をソートして取得
  const incompleteTasks = useMemo(() => {
    const incomplete = tasks.filter(
      (task) => task.status === 'not_started' || task.status === 'in_progress',
    );
    return sortTasks(incomplete);
  }, [tasks]);

  // 完了タスクを完了日降順でソート
  const completedTasks = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'completed');
    return [...completed].sort((a, b) => {
      if (!a.completed_at || !b.completed_at) return 0;
      return new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime();
    });
  }, [tasks]);

  return {
    tasks,
    incompleteTasks,
    completedTasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    fetchTasks,
    clearError,
  };
};

/**
 * 特定ステータスのタスク一覧を取得するカスタムフック
 */
export const useTasksByStatus = (status: Status): Task[] => {
  const { tasks } = useTaskContext();

  return useMemo(() => {
    const filtered = tasks.filter((task) => task.status === status);
    if (status === 'completed') {
      return [...filtered].sort((a, b) => {
        if (!a.completed_at || !b.completed_at) return 0;
        return new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime();
      });
    }
    return sortTasks(filtered);
  }, [tasks, status]);
};
