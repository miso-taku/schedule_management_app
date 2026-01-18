// カテゴリ
export type Category =
  | 'planning'
  | 'design'
  | 'implementation'
  | 'testing'
  | 'review'
  | 'debugging'
  | 'research'
  | 'operation'
  | 'meeting'
  | 'other';

// 優先度
export type Priority = 'high' | 'medium' | 'low';

// ステータス
export type Status = 'not_started' | 'in_progress' | 'completed';

// タスク
export interface Task {
  id: string;
  title: string;
  estimated_minutes: number;
  actual_minutes: number;
  category: Category;
  priority: Priority;
  due_date: string | null;
  status: Status;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  is_running: boolean;
}

// タスク作成リクエスト
export interface TaskCreate {
  title: string;
  estimated_minutes: number;
  category: Category;
  priority: Priority;
  due_date?: string | null;
}

// タスク更新リクエスト
export interface TaskUpdate {
  title?: string;
  estimated_minutes?: number;
  actual_minutes?: number;
  category?: Category;
  priority?: Priority;
  due_date?: string | null;
  status?: Status;
}

// タスク一覧レスポンス
export interface TaskListResponse {
  tasks: Task[];
}

// TimeEntry
export interface TimeEntry {
  id: string;
  task_id: string;
  started_at: string;
  ended_at: string | null;
  duration_minutes: number;
}

// タイマー開始レスポンス
export interface TimerStartResponse {
  task_id: string;
  time_entry_id: string;
  started_at: string;
}

// タイマー停止レスポンス
export interface TimerStopResponse {
  task_id: string;
  time_entry_id: string;
  started_at: string;
  ended_at: string;
  duration_minutes: number;
  total_actual_minutes: number;
}

// カテゴリ別集計
export interface CategorySummary {
  category: Category;
  minutes: number;
  percentage: number;
}

// 週次レポート
export interface WeeklyReport {
  week_start: string;
  week_end: string;
  total_minutes: number;
  by_category: CategorySummary[];
}

// カテゴリ表示名マッピング
export const CATEGORY_LABELS: Record<Category, string> = {
  planning: '企画',
  design: '設計',
  implementation: '実装',
  testing: 'テスト',
  review: 'レビュー',
  debugging: 'デバッグ',
  research: '調査',
  operation: '運用',
  meeting: '会議',
  other: 'その他',
};

// 優先度表示名マッピング
export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
};

// ステータス表示名マッピング
export const STATUS_LABELS: Record<Status, string> = {
  not_started: '未着手',
  in_progress: '進行中',
  completed: '完了',
};

// カテゴリリスト
export const CATEGORIES: Category[] = [
  'planning',
  'design',
  'implementation',
  'testing',
  'review',
  'debugging',
  'research',
  'operation',
  'meeting',
  'other',
];

// 優先度リスト
export const PRIORITIES: Priority[] = ['high', 'medium', 'low'];

// ステータスリスト
export const STATUSES: Status[] = ['not_started', 'in_progress', 'completed'];
