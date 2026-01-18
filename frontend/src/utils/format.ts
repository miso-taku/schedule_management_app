/**
 * 分を「○時間○分」形式にフォーマット
 * @param minutes - 分数
 * @returns フォーマットされた文字列（例: "2時間30分"）
 */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}分`;
  if (mins === 0) return `${hours}時間`;
  return `${hours}時間${mins}分`;
};

/**
 * 秒を「HH:MM:SS」形式にフォーマット
 * @param seconds - 秒数
 * @returns フォーマットされた文字列（例: "01:30:45"）
 */
export const formatElapsedTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (n: number): string => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
};

/**
 * 日付文字列を「YYYY-MM-DD」形式にフォーマット
 * @param dateString - ISO日付文字列
 * @returns フォーマットされた日付文字列
 */
export const formatDate = (dateString: string | null): string => {
  if (!dateString) return 'なし';
  const date = new Date(dateString);
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * 日付文字列を「YYYY年MM月DD日」形式にフォーマット
 * @param dateString - ISO日付文字列
 * @returns フォーマットされた日付文字列
 */
export const formatDateLong = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * 日付文字列を「MM/DD」形式にフォーマット
 * @param dateString - ISO日付文字列
 * @returns フォーマットされた日付文字列
 */
export const formatDateShort = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ja-JP', {
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * 見積もり精度を計算
 * @param actualMinutes - 実績時間（分）
 * @param estimatedMinutes - 見積もり時間（分）
 * @returns 精度（実績/見積もり）
 */
export const calculateAccuracy = (actualMinutes: number, estimatedMinutes: number): number => {
  if (estimatedMinutes <= 0) return 0;
  return actualMinutes / estimatedMinutes;
};

/**
 * 精度を小数点2桁の文字列にフォーマット
 * @param accuracy - 精度値
 * @returns フォーマットされた文字列（例: "1.25"）
 */
export const formatAccuracy = (accuracy: number): string => {
  return accuracy.toFixed(2);
};

/**
 * 現在の日付をYYYY-MM-DD形式で取得
 * @returns 今日の日付文字列
 */
export const getTodayString = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

/**
 * 指定日が含まれる週の月曜日を取得
 * @param date - 日付
 * @returns 月曜日の日付
 */
export const getWeekStart = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
};

/**
 * 指定日が含まれる週の日曜日を取得
 * @param date - 日付
 * @returns 日曜日の日付
 */
export const getWeekEnd = (date: Date): Date => {
  const weekStart = getWeekStart(date);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  return weekEnd;
};
