import { Check, Pencil, RotateCcw, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  ALL_FLASHCARDS,
  EXAM_DATETIME_ISO,
  EXAM_WINDOW_LABEL,
  QUESTIONS,
} from '../data';
import { QUESTION_STATUS_META } from '../hooks/useStudyStore';
import type {
  AppTab,
  FlashcardProgress,
  QuestionStatus,
  StudyPlanDay,
} from '../types';
import { PomodoroWidget } from './PomodoroWidget';

interface OverviewTabProps {
  questionStatuses: Record<number, QuestionStatus>;
  studyPlan: StudyPlanDay[];
  flashcardProgress: Record<string, FlashcardProgress>;
  onChangeStatus: (questionId: number, status: QuestionStatus) => void;
  onToggleDay: (dayId: string) => void;
  onUpdateDayTask: (dayId: string, task: string) => void;
  onResetAll: () => void;
  onJumpToQuestion: (tab: AppTab, questionId: number) => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  state: 'upcoming' | 'in_exam' | 'finished';
}

function computeCountdown(nowMs: number): CountdownParts {
  const examStart = new Date(EXAM_DATETIME_ISO).getTime();
  const examEnd = examStart + 4 * 60 * 60 * 1000; // 08:00 - 12:00
  const diff = examStart - nowMs;

  if (diff <= 0) {
    if (nowMs <= examEnd) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, state: 'in_exam' };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0, state: 'finished' };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, state: 'upcoming' };
}

function getTodayIsoVietnam(): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

const STATUS_WEIGHT: Record<QuestionStatus, number> = {
  not_started: 0,
  learning: 0.35,
  review_needed: 0.65,
  mastered: 1,
};

function getStatusTextClass(status: QuestionStatus): string {
  switch (status) {
    case 'mastered':
      return 'text-[var(--status-good-text)]';
    case 'review_needed':
      return 'text-[var(--status-warn-text)]';
    case 'learning':
      return 'text-[var(--accent)]';
    default:
      return 'text-[var(--text-muted)]';
  }
}

export function OverviewTab({
  questionStatuses,
  studyPlan,
  flashcardProgress,
  onChangeStatus,
  onToggleDay,
  onUpdateDayTask,
  onResetAll,
  onJumpToQuestion,
}: OverviewTabProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [editingDayId, setEditingDayId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = useMemo(() => computeCountdown(nowMs), [nowMs]);
  const todayIso = useMemo(() => getTodayIsoVietnam(), []);

  const progressStats = useMemo(() => {
    const totalQuestions = QUESTIONS.length;
    let masteredCount = 0;
    let reviewCount = 0;
    let weightedSum = 0;

    for (const q of QUESTIONS) {
      const st = questionStatuses[q.id] ?? q.defaultStatus;
      if (st === 'mastered') masteredCount += 1;
      if (st === 'review_needed') reviewCount += 1;
      weightedSum += STATUS_WEIGHT[st];
    }

    const overallPercent = Math.round((weightedSum / totalQuestions) * 100);
    const completedDays = studyPlan.filter((d) => d.completed).length;

    let masteredCards = 0;
    let weakCards = 0;
    for (const fc of ALL_FLASHCARDS) {
      const rec = flashcardProgress[fc.id];
      if (rec && rec.box === 3) {
        masteredCards += 1;
      } else {
        weakCards += 1;
      }
    }

    return {
      totalQuestions,
      masteredCount,
      reviewCount,
      overallPercent,
      completedDays,
      totalDays: studyPlan.length,
      masteredCards,
      weakCards,
      totalCards: ALL_FLASHCARDS.length,
    };
  }, [questionStatuses, studyPlan, flashcardProgress]);

  const startEditDay = (day: StudyPlanDay) => {
    setEditingDayId(day.id);
    setEditingText(day.task);
  };

  const commitEditDay = () => {
    if (editingDayId && editingText.trim()) {
      onUpdateDayTask(editingDayId, editingText.trim());
    }
    setEditingDayId(null);
    setEditingText('');
  };

  const cancelEditDay = () => {
    setEditingDayId(null);
    setEditingText('');
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Top editorial band: Countdown + compact Pomodoro */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
        <section
          aria-label="Đếm ngược ngày thi"
          className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 lg:col-span-8"
        >
          <div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              Học phần Phương tiện dạy học hiện đại · {EXAM_WINDOW_LABEL}
            </p>
            <h1 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:mt-2 sm:text-3xl">
              Đếm ngược đến giờ thi
            </h1>
          </div>

          <div className="mt-5 sm:mt-6">
            {countdown.state === 'upcoming' ? (
              <div className="grid grid-cols-4 gap-2 border-t border-[var(--border-hairline)] pt-4 sm:gap-6 sm:pt-5">
                {[
                  { value: countdown.days, label: 'Ngày' },
                  {
                    value: String(countdown.hours).padStart(2, '0'),
                    label: 'Giờ',
                  },
                  {
                    value: String(countdown.minutes).padStart(2, '0'),
                    label: 'Phút',
                  },
                  {
                    value: String(countdown.seconds).padStart(2, '0'),
                    label: 'Giây',
                  },
                ].map((unit) => (
                  <div key={unit.label} className="min-w-0">
                    <div className="font-mono-num text-2xl font-medium tracking-tight text-[var(--accent)] sm:text-4xl">
                      {unit.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-secondary)] sm:mt-1 sm:text-sm">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : countdown.state === 'in_exam' ? (
              <div className="border-t border-[var(--border-hairline)] pt-4 sm:pt-5">
                <p className="font-editorial text-lg font-medium text-[var(--accent)] sm:text-xl">
                  Đang trong khung giờ thi (08:00 – 12:00, 08/12/2026)
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Chúc bạn bình tĩnh và hoàn thành thật tốt bài thi.
                </p>
              </div>
            ) : (
              <div className="border-t border-[var(--border-hairline)] pt-4 sm:pt-5">
                <p className="font-editorial text-lg font-medium text-[var(--text-primary)] sm:text-xl">
                  Kỳ thi ngày 08/12/2026 đã kết thúc
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Bạn vẫn có thể dùng sơ đồ, flashcard và tự kiểm tra để hệ thống lại kiến thức bất cứ lúc nào.
                </p>
              </div>
            )}
          </div>
        </section>

        <div className="lg:col-span-4">
          <PomodoroWidget />
        </div>
      </div>

      {/* Overall progress + 6 Questions */}
      <section aria-labelledby="questions-heading" className="space-y-4 sm:space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="questions-heading"
              className="font-editorial text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
            >
              Tiến độ 6 câu hỏi ôn tập
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              <span className="font-mono-num font-medium text-[var(--text-primary)]">
                {progressStats.masteredCount}/{progressStats.totalQuestions}
              </span>{' '}
              câu thuộc ·{' '}
              <span className="font-mono-num font-medium text-[var(--text-primary)]">
                {progressStats.masteredCards}/{progressStats.totalCards}
              </span>{' '}
              thẻ nhớ ·{' '}
              <span className="font-mono-num font-medium text-[var(--text-primary)]">
                {progressStats.completedDays}/{progressStats.totalDays}
              </span>{' '}
              ngày xong
            </p>
          </div>
          <div className="font-mono-num text-sm font-medium text-[var(--accent)]">
            Tổng tiến độ: {progressStats.overallPercent}%
          </div>
        </div>

        {/* Hairline progress bar */}
        <div
          role="progressbar"
          aria-valuenow={progressStats.overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ ôn tập tổng thể"
          className="h-2 w-full overflow-hidden rounded-[4px] bg-[var(--bg-subtle)]"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200"
            style={{ width: `${progressStats.overallPercent}%` }}
          />
        </div>

        {/* Clean editorial list of 6 questions */}
        <div className="divide-y divide-[var(--border-hairline)] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {QUESTIONS.map((q) => {
            const status = questionStatuses[q.id] ?? q.defaultStatus;
            const qCards = q.flashcards;
            const qMasteredCards = qCards.filter(
              (c) => flashcardProgress[c.id]?.box === 3,
            ).length;

            return (
              <div
                key={q.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono-num text-sm font-medium text-[var(--accent)]">
                      {q.code}
                    </span>
                    <h3 className="font-editorial text-lg font-semibold leading-snug text-[var(--text-primary)]">
                      {q.title}
                    </h3>
                  </div>

                  {/* Card count metadata */}
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
                    <span className="font-mono-num text-xs text-[var(--text-muted)]">
                      {qMasteredCards}/{qCards.length} thẻ đã nhớ
                    </span>

                    {/* Desktop inline quick links */}
                    <span
                      aria-hidden="true"
                      className="hidden text-[var(--border-strong)] sm:inline"
                    >
                      ·
                    </span>
                    <div className="hidden items-center gap-3 sm:inline-flex">
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion('mindmap', q.id)}
                        className="cursor-pointer whitespace-nowrap text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        Sơ đồ
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion('flashcards', q.id)}
                        className="cursor-pointer whitespace-nowrap text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        Flashcard
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion('selftest', q.id)}
                        className="cursor-pointer whitespace-nowrap text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        Tự kiểm tra
                      </button>
                    </div>
                  </div>
                </div>

                {/* Status select */}
                <div className="shrink-0 sm:pl-4">
                  <label htmlFor={`status-q-${q.id}`} className="sr-only">
                    Trạng thái {q.code}
                  </label>
                  <select
                    id={`status-q-${q.id}`}
                    value={status}
                    onChange={(e) =>
                      onChangeStatus(q.id, e.target.value as QuestionStatus)
                    }
                    className={`min-h-[44px] w-full cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-2 text-sm font-medium transition-colors hover:border-[var(--border-strong)] sm:min-h-[40px] sm:w-auto sm:py-1.5 ${getStatusTextClass(status)}`}
                  >
                    {(
                      Object.keys(QUESTION_STATUS_META) as QuestionStatus[]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {QUESTION_STATUS_META[st].label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mobile touch-friendly 3-column quick jump row */}
                <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] overflow-hidden rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] sm:hidden">
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion('mindmap', q.id)}
                    className="min-h-[42px] cursor-pointer whitespace-nowrap px-2 py-2 text-center text-sm font-medium text-[var(--accent)] active:bg-[var(--bg-subtle)]"
                  >
                    Sơ đồ
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion('flashcards', q.id)}
                    className="min-h-[42px] cursor-pointer whitespace-nowrap px-2 py-2 text-center text-sm font-medium text-[var(--accent)] active:bg-[var(--bg-subtle)]"
                  >
                    Flashcard
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion('selftest', q.id)}
                    className="min-h-[42px] cursor-pointer whitespace-nowrap px-2 py-2 text-center text-sm font-medium text-[var(--accent)] active:bg-[var(--bg-subtle)]"
                  >
                    Kiểm tra
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6-day study plan */}
      <section aria-labelledby="plan-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="plan-heading"
            className="font-editorial text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
          >
            Kế hoạch ôn tập 6 ngày
          </h2>
          <span className="text-xs text-[var(--text-secondary)] sm:text-sm">
            03/12 – 08/12/2026 · Chạm biểu tượng bút để sửa
          </span>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {studyPlan.map((day) => {
            const isToday = day.dateIso === todayIso;
            const isEditing = editingDayId === day.id;

            return (
              <div
                key={day.id}
                className={`px-4 py-3.5 sm:px-5 ${
                  isToday ? 'bg-[var(--accent-soft)]/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex min-h-[44px] items-center sm:min-h-[36px]">
                    <input
                      id={`plan-${day.id}`}
                      type="checkbox"
                      checked={day.completed}
                      onChange={() => onToggleDay(day.id)}
                      className="h-5 w-5 cursor-pointer rounded-[4px] accent-[var(--accent)]"
                    />
                  </div>

                  <div className="min-w-0 flex-1 pt-2 sm:pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <label
                          htmlFor={`plan-${day.id}`}
                          className="cursor-pointer text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {day.dayLabel}
                        </label>
                        {isToday && (
                          <span className="text-xs font-medium text-[var(--accent)]">
                            · Hôm nay
                          </span>
                        )}
                      </div>

                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEditDay(day)}
                          aria-label={`Sửa kế hoạch ${day.dayLabel}`}
                          className="-mr-2 -mt-2 inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] sm:min-h-[38px] sm:min-w-[38px]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitEditDay();
                            if (e.key === 'Escape') cancelEditDay();
                          }}
                          aria-label={`Nội dung kế hoạch ${day.dayLabel}`}
                          autoFocus
                          className="min-h-[44px] w-full flex-1 rounded-[5px] border border-[var(--accent)] bg-[var(--bg-page)] px-3 py-2 text-base text-[var(--text-primary)] sm:min-h-[40px]"
                        />
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                          <button
                            type="button"
                            onClick={commitEditDay}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-[5px] bg-[var(--accent)] px-3.5 py-2 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] sm:min-h-[40px]"
                          >
                            <Check className="h-4 w-4" />
                            <span>Lưu</span>
                          </button>
                          <button
                            type="button"
                            onClick={cancelEditDay}
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:min-h-[40px]"
                          >
                            <X className="h-4 w-4" />
                            <span>Hủy</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p
                        className={`mt-1 text-[15px] leading-relaxed sm:text-base ${
                          day.completed
                            ? 'text-[var(--text-muted)] line-through'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {day.task}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset progress footer bar */}
      <section
        aria-label="Quản lý dữ liệu ôn tập"
        className="flex flex-col items-stretch justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center"
      >
        <p className="text-sm text-[var(--text-secondary)]">
          Toàn bộ tiến độ, kế hoạch, kết quả tự kiểm tra và giao diện được lưu tự động trên trình duyệt.
        </p>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--status-bad-text)] transition-colors hover:border-[var(--status-bad-border)] hover:bg-[var(--status-bad-bg)] sm:min-h-[40px] sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Đặt lại tiến độ</span>
          </button>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="text-sm font-medium text-[var(--status-bad-text)]">
              Xóa toàn bộ tiến độ?
            </span>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-[5px] border border-[var(--status-bad-border)] bg-[var(--status-bad-bg)] px-3.5 py-2 text-sm font-medium text-[var(--status-bad-text)] hover:opacity-90 sm:min-h-[40px]"
              >
                Xác nhận đặt lại
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:min-h-[40px]"
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
