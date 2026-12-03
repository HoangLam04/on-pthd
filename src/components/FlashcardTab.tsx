import {
  ArrowLeft,
  ArrowRight,
  Filter,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_FLASHCARDS, QUESTIONS } from '../data';
import type { FlashcardItem, FlashcardProgress } from '../types';

interface FlashcardTabProps {
  selectedQuestionFilter: number | 'all';
  onSelectQuestionFilter: (filter: number | 'all') => void;
  flashcardProgress: Record<string, FlashcardProgress>;
  onRateCard: (
    cardId: string,
    rating: 'forgot' | 'unsure' | 'remembered',
  ) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isWeakCard(progress?: FlashcardProgress): boolean {
  if (!progress) return true;
  return (
    progress.box < 3 ||
    progress.lastRating === 'forgot' ||
    progress.lastRating === 'unsure'
  );
}

const BOX_LABEL: Record<1 | 2 | 3, string> = {
  1: 'Hộp 1 · Cần ôn gấp',
  2: 'Hộp 2 · Đang củng cố',
  3: 'Hộp 3 · Đã thuộc',
};

export function FlashcardTab({
  selectedQuestionFilter,
  onSelectQuestionFilter,
  flashcardProgress,
  onRateCard,
}: FlashcardTabProps) {
  const [weakOnly, setWeakOnly] = useState<boolean>(false);
  const [queue, setQueue] = useState<FlashcardItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [rememberedIds, setRememberedIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [sessionTotalUnique, setSessionTotalUnique] = useState<number>(0);
  const [sessionFinished, setSessionFinished] = useState<boolean>(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef<boolean>(false);

  // Base pool filtered by question & weak-only toggle
  const filteredPool = useMemo(() => {
    const byQuestion =
      selectedQuestionFilter === 'all'
        ? ALL_FLASHCARDS
        : ALL_FLASHCARDS.filter((c) => c.questionId === selectedQuestionFilter);

    const list = weakOnly
      ? byQuestion.filter((c) => isWeakCard(flashcardProgress[c.id]))
      : byQuestion;

    // Prioritize lower Leitner boxes first (Box 1 -> Box 2 -> Box 3)
    return [...list].sort((a, b) => {
      const boxA = flashcardProgress[a.id]?.box ?? 1;
      const boxB = flashcardProgress[b.id]?.box ?? 1;
      return boxA - boxB;
    });
  }, [selectedQuestionFilter, weakOnly, flashcardProgress]);

  // Leitner distribution for current question filter
  const boxCounts = useMemo(() => {
    const byQuestion =
      selectedQuestionFilter === 'all'
        ? ALL_FLASHCARDS
        : ALL_FLASHCARDS.filter((c) => c.questionId === selectedQuestionFilter);
    let box1 = 0;
    let box2 = 0;
    let box3 = 0;
    for (const c of byQuestion) {
      const b = flashcardProgress[c.id]?.box ?? 1;
      if (b === 1) box1 += 1;
      else if (b === 2) box2 += 1;
      else box3 += 1;
    }
    return { box1, box2, box3, total: byQuestion.length };
  }, [selectedQuestionFilter, flashcardProgress]);

  const initSession = useCallback((cards: FlashcardItem[], shuffle = false) => {
    const ordered = shuffle ? shuffleArray(cards) : cards;
    setQueue(ordered);
    setCurrentIndex(0);
    setIsFlipped(false);
    setRememberedIds(new Set());
    setSessionTotalUnique(ordered.length);
    setSessionFinished(false);
  }, []);

  // Re-initialize session when filter or weakOnly changes (NOT on every single card rating)
  useEffect(() => {
    const byQuestion =
      selectedQuestionFilter === 'all'
        ? ALL_FLASHCARDS
        : ALL_FLASHCARDS.filter((c) => c.questionId === selectedQuestionFilter);
    const list = weakOnly
      ? byQuestion.filter((c) => isWeakCard(flashcardProgress[c.id]))
      : byQuestion;
    const sorted = [...list].sort((a, b) => {
      const boxA = flashcardProgress[a.id]?.box ?? 1;
      const boxB = flashcardProgress[b.id]?.box ?? 1;
      return boxA - boxB;
    });
    initSession(sorted, false);
    // Intentionally only rebuild queue when filter controls change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedQuestionFilter, weakOnly]);

  const currentCard = queue[currentIndex] ?? null;

  const goPrev = useCallback(() => {
    if (queue.length === 0) return;
    setSessionFinished(false);
    setIsFlipped(false);
    setCurrentIndex((idx) => (idx > 0 ? idx - 1 : queue.length - 1));
  }, [queue.length]);

  const goNext = useCallback(() => {
    if (queue.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((idx) => {
      if (idx + 1 < queue.length) return idx + 1;
      return 0;
    });
  }, [queue.length]);

  const handleGrade = useCallback(
    (rating: 'forgot' | 'unsure' | 'remembered') => {
      if (!currentCard) return;
      onRateCard(currentCard.id, rating);

      let nextRemembered = rememberedIds;
      if (rating === 'remembered') {
        nextRemembered = new Set(rememberedIds);
        nextRemembered.add(currentCard.id);
        setRememberedIds(nextRemembered);
      } else if (rememberedIds.has(currentCard.id)) {
        nextRemembered = new Set(rememberedIds);
        nextRemembered.delete(currentCard.id);
        setRememberedIds(nextRemembered);
      }

      // Leitner in-session re-queue: Forgot returns after 2 cards, Unsure returns after 4 cards
      setQueue((prevQueue) => {
        const nextQueue = [...prevQueue];
        if (rating === 'forgot' || rating === 'unsure') {
          const offset = rating === 'forgot' ? 2 : 4;
          const insertAt = Math.min(currentIndex + 1 + offset, nextQueue.length);
          nextQueue.splice(insertAt, 0, currentCard);
        }
        const nextIdx = currentIndex + 1;
        if (nextIdx >= nextQueue.length) {
          setSessionFinished(true);
        } else {
          setCurrentIndex(nextIdx);
        }
        return nextQueue;
      });
      setIsFlipped(false);
    },
    [currentCard, currentIndex, onRateCard, rememberedIds],
  );

  // Keyboard shortcuts: Space = flip, 1/2/3 = grade, Left/Right = navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (sessionFinished || !currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (isFlipped && e.key === '1') {
        e.preventDefault();
        handleGrade('forgot');
      } else if (isFlipped && e.key === '2') {
        e.preventDefault();
        handleGrade('unsure');
      } else if (isFlipped && e.key === '3') {
        e.preventDefault();
        handleGrade('remembered');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, sessionFinished, isFlipped, goPrev, goNext, handleGrade]);

  // Mobile horizontal swipe handlers for switching cards
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
    swipedRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swipedRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleCardClick = () => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    setIsFlipped((f) => !f);
  };

  const sessionPercent =
    sessionTotalUnique > 0
      ? Math.round((rememberedIds.size / sessionTotalUnique) * 100)
      : 0;

  const currentCardProgress = currentCard
    ? flashcardProgress[currentCard.id]
    : undefined;
  const currentCardBox = currentCardProgress?.box ?? 1;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header + Leitner summary */}
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            Flashcard ôn chủ động
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Hộp 1:{' '}
            <span className="font-mono-num font-medium text-[var(--status-bad-text)]">
              {boxCounts.box1}
            </span>{' '}
            · Hộp 2:{' '}
            <span className="font-mono-num font-medium text-[var(--status-warn-text)]">
              {boxCounts.box2}
            </span>{' '}
            · Hộp 3:{' '}
            <span className="font-mono-num font-medium text-[var(--status-good-text)]">
              {boxCounts.box3}
            </span>{' '}
            <span className="text-[var(--text-muted)]">
              ({boxCounts.total} thẻ)
            </span>
          </p>
        </div>

        <div className="font-mono-num text-sm font-medium text-[var(--accent)]">
          Đã nhớ phiên này: {rememberedIds.size}/{sessionTotalUnique}
        </div>
      </div>

      {/* Filters bar: clean horizontal scroll strip for questions on mobile + 2-col controls */}
      <div className="flex flex-col gap-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Lọc theo câu hỏi"
          className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:p-0"
        >
          <button
            type="button"
            onClick={() => onSelectQuestionFilter('all')}
            className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-[5px] border px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-[38px] sm:py-1 ${
              selectedQuestionFilter === 'all'
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            Tất cả
          </button>
          {QUESTIONS.map((q) => {
            const active = selectedQuestionFilter === q.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectQuestionFilter(q.id)}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-[5px] border px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-[38px] sm:py-1 ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {q.code}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            onClick={() => setWeakOnly((w) => !w)}
            aria-pressed={weakOnly}
            className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-[38px] sm:py-1 ${
              weakOnly
                ? 'border-[var(--status-warn-border)] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span>Chỉ thẻ yếu</span>
          </button>

          <button
            type="button"
            onClick={() => initSession(filteredPool, true)}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px] sm:py-1"
          >
            <Shuffle className="h-4 w-4" />
            <span>Xáo trộn</span>
          </button>
        </div>
      </div>

      {/* Session progress bar */}
      <div className="space-y-1.5">
        <div
          role="progressbar"
          aria-valuenow={sessionPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ phiên học flashcard"
          className="h-1.5 w-full overflow-hidden rounded-[4px] bg-[var(--bg-subtle)]"
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-200"
            style={{ width: `${sessionPercent}%` }}
          />
        </div>
        {queue.length > 0 && !sessionFinished && (
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="font-mono-num">
              Thẻ {currentIndex + 1}/{queue.length}
            </span>
            <span className="truncate">{BOX_LABEL[currentCardBox]}</span>
          </div>
        )}
      </div>

      {/* Main Card Area */}
      {queue.length === 0 ? (
        <div className="mx-auto max-w-2xl rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center sm:p-8">
          <h2 className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
            Không còn thẻ yếu nào trong bộ lọc này
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Tất cả thẻ thuộc bộ lọc hiện tại đã đạt Hộp 3 (Đã thuộc). Bạn có thể tắt chế độ &ldquo;Chỉ thẻ yếu&rdquo; để ôn lại toàn bộ.
          </p>
          <button
            type="button"
            onClick={() => setWeakOnly(false)}
            className="mt-5 min-h-[44px] w-full cursor-pointer rounded-[5px] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] sm:w-auto"
          >
            Xem toàn bộ thẻ
          </button>
        </div>
      ) : sessionFinished ? (
        <div className="mx-auto max-w-2xl rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center sm:p-8">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)]">
            Hoàn thành phiên ôn flashcard
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Bạn đã nhớ{' '}
            <span className="font-mono-num font-semibold text-[var(--status-good-text)]">
              {rememberedIds.size}/{sessionTotalUnique}
            </span>{' '}
            thẻ trong phiên này. Các thẻ Quên hoặc Chưa chắc vẫn nằm ở Hộp 1–2 để ưu tiên ôn lại.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-center">
            <button
              type="button"
              onClick={() => initSession(filteredPool, true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ôn lại &amp; xáo trộn</span>
            </button>
            {!weakOnly && (
              <button
                type="button"
                onClick={() => setWeakOnly(true)}
                className="min-h-[44px] cursor-pointer rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                Chuyển sang chỉ thẻ yếu
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4 sm:space-y-5">
          {/* 3D Flip Card with touch swipe left/right */}
          <div
            className="flashcard-scene"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Đang xem đáp án. Nhấn hoặc gõ Space để quay lại câu hỏi.'
                  : 'Đang xem câu hỏi. Nhấn hoặc gõ Space để lật xem đáp án.'
              }
              onClick={handleCardClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setIsFlipped((f) => !f);
                }
              }}
              className={`flashcard-inner grid min-h-[240px] cursor-pointer select-text sm:min-h-[330px] ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* Front face */}
              <div className="flashcard-face col-start-1 row-start-1 flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] sm:text-sm">
                  <span className="truncate">
                    Câu {currentCard.questionId} · {currentCard.sectionLabel}
                  </span>
                  <span className="shrink-0">Câu hỏi</span>
                </div>

                <div className="my-6 sm:my-8">
                  <p className="font-editorial text-lg font-semibold leading-relaxed text-[var(--text-primary)] sm:text-2xl">
                    {currentCard.front}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 text-xs text-[var(--text-secondary)] sm:pt-4 sm:text-sm">
                  <span className="sm:hidden">
                    Chạm để lật · Vuốt trái/phải để đổi thẻ
                  </span>
                  <span className="hidden sm:inline">
                    Tự trả lời trong đầu rồi bấm vào thẻ để lật
                  </span>
                  <span className="font-mono-num hidden text-xs text-[var(--text-muted)] sm:inline">
                    Space
                  </span>
                </div>
              </div>

              {/* Back face */}
              <div className="flashcard-face flashcard-back col-start-1 row-start-1 flex flex-col justify-between rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--accent)] sm:text-sm">
                  <span className="truncate">
                    Câu {currentCard.questionId} · {currentCard.sectionLabel}
                  </span>
                  <span className="shrink-0 font-medium">Đáp án</span>
                </div>

                <div className="my-5 max-w-[68ch] space-y-2 text-[15px] leading-relaxed text-[var(--text-primary)] sm:my-6 sm:space-y-2.5 sm:text-base">
                  {currentCard.back.split('\n').map((line, idx) => (
                    <p key={idx} className="m-0">
                      {line}
                    </p>
                  ))}
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-3.5 text-xs text-[var(--text-secondary)] sm:pt-4 sm:text-sm">
                  Chấm mức độ nhớ bên dưới để xếp hộp Leitner
                </div>
              </div>
            </div>
          </div>

          {/* Grading controls (visible once flipped, or Flip CTA before flip) */}
          {!isFlipped ? (
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Thẻ trước"
                className="inline-flex min-h-[46px] min-w-[46px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[44px] sm:px-4"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Trước</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="min-h-[46px] flex-1 cursor-pointer whitespace-nowrap rounded-[5px] bg-[var(--accent)] px-4 py-2 text-base font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] sm:min-h-[44px] sm:px-5"
              >
                Lật xem đáp án
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Thẻ sau"
                className="inline-flex min-h-[46px] min-w-[46px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[44px] sm:px-4"
              >
                <span className="hidden sm:inline">Sau</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleGrade('forgot')}
                  className="flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-[5px] border border-[var(--status-bad-border)] bg-[var(--status-bad-bg)] px-2 py-2 text-[var(--status-bad-text)] transition-opacity hover:opacity-90 sm:min-h-[52px] sm:px-3"
                >
                  <span className="text-sm font-semibold sm:text-base">
                    Quên
                  </span>
                  <span className="font-mono-num text-[11px] opacity-85 sm:text-xs">
                    <span className="hidden sm:inline">Phím 1 · </span>Lặp sớm
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleGrade('unsure')}
                  className="flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-[5px] border border-[var(--status-warn-border)] bg-[var(--status-warn-bg)] px-2 py-2 text-[var(--status-warn-text)] transition-opacity hover:opacity-90 sm:min-h-[52px] sm:px-3"
                >
                  <span className="text-sm font-semibold sm:text-base">
                    Chưa chắc
                  </span>
                  <span className="font-mono-num text-[11px] opacity-85 sm:text-xs">
                    <span className="hidden sm:inline">Phím 2 · </span>Ôn lại
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleGrade('remembered')}
                  className="flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-[5px] border border-[var(--status-good-border)] bg-[var(--status-good-bg)] px-2 py-2 text-[var(--status-good-text)] transition-opacity hover:opacity-90 sm:min-h-[52px] sm:px-3"
                >
                  <span className="text-sm font-semibold sm:text-base">
                    Nhớ
                  </span>
                  <span className="font-mono-num text-[11px] opacity-85 sm:text-xs">
                    <span className="hidden sm:inline">Phím 3 · </span>Lên hộp
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Thẻ trước</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                >
                  <span>Thẻ sau</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Subtle keyboard legend on desktop */}
          <p className="hidden text-center text-xs text-[var(--text-muted)] sm:block">
            Phím tắt: Space lật thẻ · 1 Quên · 2 Chưa chắc · 3 Nhớ · ← / → chuyển thẻ
          </p>
        </div>
      )}
    </div>
  );
}
