import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type PomodoroPhase = 'focus' | 'break';

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.65);
  } catch {
    // Ignore audio failures when blocked by autoplay policy
  }
}

export function PomodoroWidget() {
  const [phase, setPhase] = useState<PomodoroPhase>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(FOCUS_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [justFinished, setJustFinished] = useState<boolean>(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setJustFinished(true);
          playGentleChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const switchPhase = (nextPhase: PomodoroPhase) => {
    setIsRunning(false);
    setJustFinished(false);
    setPhase(nextPhase);
    setSecondsLeft(nextPhase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  const handleToggle = () => {
    setJustFinished(false);
    if (secondsLeft === 0) {
      setSecondsLeft(phase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
    }
    setIsRunning((r) => !r);
  };

  const handleReset = () => {
    setIsRunning(false);
    setJustFinished(false);
    setSecondsLeft(phase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section
      aria-label="Bộ hẹn giờ Pomodoro"
      className="flex h-full flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-[var(--text-secondary)]">
          Pomodoro
        </span>
        <div
          role="group"
          aria-label="Chọn phiên Pomodoro"
          className="inline-flex rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5 text-xs"
        >
          <button
            type="button"
            onClick={() => switchPhase('focus')}
            className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 py-1 font-medium transition-colors sm:min-h-[28px] ${
              phase === 'focus'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            25 phút
          </button>
          <button
            type="button"
            onClick={() => switchPhase('break')}
            className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 py-1 font-medium transition-colors sm:min-h-[28px] ${
              phase === 'break'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            5 phút
          </button>
        </div>
      </div>

      <div className="my-3 flex items-baseline justify-between gap-3">
        <div
          className="font-mono-num text-3xl font-medium tracking-tight text-[var(--text-primary)]"
          aria-live="off"
        >
          {minutes}:{seconds}
        </div>
        <span className="text-right text-xs text-[var(--text-muted)]">
          {justFinished
            ? phase === 'focus'
              ? 'Hết 25 phút — nghỉ ngắn'
              : 'Hết giờ nghỉ'
            : phase === 'focus'
              ? 'Tập trung ôn tập'
              : 'Nghỉ ngắn'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggle}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] bg-[var(--accent)] px-3.5 py-2 text-sm font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] sm:min-h-[40px]"
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" />
              <span>Tạm dừng</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              <span>{secondsLeft === 0 ? 'Chạy lại' : 'Bắt đầu'}</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Đặt lại đồng hồ Pomodoro"
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[40px] sm:min-w-[40px]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
