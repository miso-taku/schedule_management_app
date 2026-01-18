import { useTimer } from '../../hooks/useTimer';
import { formatElapsedTime } from '../../utils/format';

interface TimerButtonProps {
  taskId: string;
}

const TimerButton = ({ taskId }: TimerButtonProps) => {
  const { elapsedSeconds, startTimer, stopTimer, runningTaskId } = useTimer();

  const isThisTaskRunning = runningTaskId === taskId;

  const handleClick = async () => {
    if (isThisTaskRunning) {
      await stopTimer(taskId);
    } else {
      await startTimer(taskId);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleClick}
        className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
          isThisTaskRunning
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-green-100 text-green-600 hover:bg-green-200'
        }`}
        title={isThisTaskRunning ? 'タイマーを停止' : 'タイマーを開始'}
      >
        {isThisTaskRunning ? (
          // 停止アイコン（四角）
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="1" />
          </svg>
        ) : (
          // 再生アイコン（三角）
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>

      {/* 計測中の経過時間表示 */}
      {isThisTaskRunning && (
        <span className="text-sm font-mono text-red-600 font-medium">
          {formatElapsedTime(elapsedSeconds)}
        </span>
      )}
    </div>
  );
};

export default TimerButton;
