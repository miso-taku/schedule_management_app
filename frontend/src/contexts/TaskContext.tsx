import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Task, TaskCreate, TaskUpdate } from '../types';
import { taskApi, timerApi } from '../api/client';

interface TaskContextType {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  runningTaskId: string | null;
  fetchTasks: (status?: string) => Promise<void>;
  createTask: (data: TaskCreate) => Promise<Task>;
  updateTask: (id: string, data: TaskUpdate) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  startTimer: (taskId: string) => Promise<void>;
  stopTimer: (taskId: string) => Promise<void>;
  clearError: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider = ({ children }: TaskProviderProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [runningTaskId, setRunningTaskId] = useState<string | null>(null);

  const fetchTasks = useCallback(async (status?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await taskApi.getTasks(status);
      setTasks(data);

      // 計測中のタスクを検出
      const runningTask = data.find((task) => task.is_running);
      setRunningTaskId(runningTask?.id || null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タスクの取得に失敗しました';
      setError(message);
      console.error('Failed to fetch tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (data: TaskCreate): Promise<Task> => {
    try {
      setError(null);
      const newTask = await taskApi.createTask(data);
      setTasks((prev) => [...prev, newTask]);
      return newTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タスクの作成に失敗しました';
      setError(message);
      throw err;
    }
  }, []);

  const updateTask = useCallback(async (id: string, data: TaskUpdate): Promise<Task> => {
    try {
      setError(null);
      const updatedTask = await taskApi.updateTask(id, data);
      setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
      return updatedTask;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タスクの更新に失敗しました';
      setError(message);
      throw err;
    }
  }, []);

  const deleteTask = useCallback(async (id: string): Promise<void> => {
    try {
      setError(null);
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
      if (runningTaskId === id) {
        setRunningTaskId(null);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タスクの削除に失敗しました';
      setError(message);
      throw err;
    }
  }, [runningTaskId]);

  const startTimer = useCallback(async (taskId: string): Promise<void> => {
    try {
      setError(null);
      await timerApi.start(taskId);
      setRunningTaskId(taskId);

      // タスク一覧を再取得して状態を同期
      const data = await taskApi.getTasks();
      setTasks(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タイマーの開始に失敗しました';
      setError(message);
      throw err;
    }
  }, []);

  const stopTimer = useCallback(async (taskId: string): Promise<void> => {
    try {
      setError(null);
      await timerApi.stop(taskId);
      setRunningTaskId(null);

      // タスク一覧を再取得して実績時間を同期
      const data = await taskApi.getTasks();
      setTasks(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'タイマーの停止に失敗しました';
      setError(message);
      throw err;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // 初回マウント時にタスク一覧を取得
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const value: TaskContextType = {
    tasks,
    isLoading,
    error,
    runningTaskId,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    startTimer,
    stopTimer,
    clearError,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTaskContext = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};
