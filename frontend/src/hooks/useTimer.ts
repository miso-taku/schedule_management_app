import { useState, useEffect, useCallback } from 'react';
import { useTaskContext } from '../contexts/TaskContext';

interface UseTimerResult {
  runningTaskId: string | null;
  elapsedSeconds: number;
  isRunning: boolean;
  startTimer: (taskId: string) => Promise<void>;
  stopTimer: (taskId: string) => Promise<void>;
}

/**
 * タイマー機能を提供するカスタムフック
 */
export const useTimer = (): UseTimerResult => {
  const { runningTaskId, startTimer: contextStartTimer, stopTimer: contextStopTimer } =
    useTaskContext();

  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // タイマーの経過時間を更新
  useEffect(() => {
    if (!runningTaskId) {
      setElapsedSeconds(0);
      return;
    }

    // 1秒ごとに経過時間を更新
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [runningTaskId]);

  // タイマー開始時に経過時間をリセット
  const startTimer = useCallback(
    async (taskId: string) => {
      await contextStartTimer(taskId);
      setElapsedSeconds(0);
    },
    [contextStartTimer],
  );

  // タイマー停止
  const stopTimer = useCallback(
    async (taskId: string) => {
      await contextStopTimer(taskId);
      setElapsedSeconds(0);
    },
    [contextStopTimer],
  );

  return {
    runningTaskId,
    elapsedSeconds,
    isRunning: runningTaskId !== null,
    startTimer,
    stopTimer,
  };
};
