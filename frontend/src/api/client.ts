import axios from 'axios';
import type {
  Task,
  TaskCreate,
  TaskUpdate,
  TaskListResponse,
  TimerStartResponse,
  TimerStopResponse,
  WeeklyReport,
} from '../types';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// タスクAPI
export const taskApi = {
  // タスク一覧取得
  getTasks: async (status?: string): Promise<Task[]> => {
    const params = status ? { status } : {};
    const response = await apiClient.get<TaskListResponse>('/tasks', { params });
    return response.data.tasks;
  },

  // タスク詳細取得
  getTask: async (id: string): Promise<Task> => {
    const response = await apiClient.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  // タスク作成
  createTask: async (data: TaskCreate): Promise<Task> => {
    const response = await apiClient.post<Task>('/tasks', data);
    return response.data;
  },

  // タスク更新
  updateTask: async (id: string, data: TaskUpdate): Promise<Task> => {
    const response = await apiClient.put<Task>(`/tasks/${id}`, data);
    return response.data;
  },

  // タスク削除
  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};

// タイマーAPI
export const timerApi = {
  // タイマー開始
  start: async (taskId: string): Promise<TimerStartResponse> => {
    const response = await apiClient.post<TimerStartResponse>(`/tasks/${taskId}/start`);
    return response.data;
  },

  // タイマー停止
  stop: async (taskId: string): Promise<TimerStopResponse> => {
    const response = await apiClient.post<TimerStopResponse>(`/tasks/${taskId}/stop`);
    return response.data;
  },
};

// レポートAPI
export const reportApi = {
  // 週次レポート取得
  getWeeklyReport: async (date?: string): Promise<WeeklyReport> => {
    const params = date ? { date } : {};
    const response = await apiClient.get<WeeklyReport>('/reports/weekly', { params });
    return response.data;
  },
};

export default apiClient;
