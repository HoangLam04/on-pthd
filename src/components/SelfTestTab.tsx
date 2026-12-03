import { Check, Eye, EyeOff, List, Shuffle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from '../data';
import { QUESTION_STATUS_META } from '../hooks/useStudyStore';
import type {
  ContentBlock,
  QuestionStatus,
  SelfTestRating,
  SelfTestRecord,
} from '../types';

interface SelfTestTabProps {
  selectedQuestionId: number;
  onSelectQuestion: (id: number) => void;
  questionStatuses: Record<number, QuestionStatus>;
  selfTests: Record<number, SelfTestRecord>;
  onSaveDraft: (questionId: number, draft: string) => void;
  onGradeSelfTest: (questionId: number, rating: SelfTestRating) => void;
}

const RATING_LABEL: Record<SelfTestRating, string> = {
  good: 'Tốt (Đã thuộc)',
  okay: 'Tạm (Cần ôn lại)',
  poor: 'Chưa (Đang học)',
};

function renderBlock(block: ContentBlock, idx: number) {
  switch (block.type) {
    case 'subheading':
      return (
        <h4
          key={idx}
          className="mt-4 text-base font-semibold text-[var(--text-primary)]"
        >
          {block.text}
        </h4>
      );
    case 'paragraph':
      return (
        <p
          key={idx}
          className="mt-2 max-w-[68ch] text-base leading-relaxed text-[var(--text-primary)]"
        >
          {block.label && (
            <strong className="font-semibold text-[var(--text-primary)]">
              {block.label}:{' '}
            </strong>
          )}
          {block.text}
        </p>
      );
    case 'list':
      if (block.ordered) {
        return (
          <ol
            key={idx}
            className="mt-2 max-w-[68ch] list-decimal space-y-1.5 pl-5 text-base leading-relaxed text-[var(--text-primary)]"
          >
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        );
      }
      return (
        <ul
          key={idx}
          className="mt-2 max-w-[68ch] list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[var(--text-primary)]"
        >
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div key={idx} className="mt-3">
          {/* Mobile stacked view: zero horizontal scrolling on phones */}
          <div className="space-y-3 md:hidden">
            {block.table.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5"
              >
                <div className="border-b border-[var(--border-hairline)] pb-2 text-sm font-semibold text-[var(--accent)]">
                  {row[0]}
                </div>
                <dl className="mt-2.5 space-y-2.5 text-[15px] leading-relaxed">
                  {row.slice(1).map((cell, cIdx) => {
                    const colHeader = block.table.headers[cIdx + 1];
                    return (
                      <div key={cIdx}>
                        {colHeader && (
                          <dt className="text-xs font-semibold text-[var(--text-secondary)]">
                            {colHeader}
                          </dt>
                        )}
                        <dd className="mt-0.5 text-[var(--text-primary)]">
                          {cell}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>

          {/* Desktop multi-column comparison table */}
          <div className="hidden overflow-x-auto rounded-[5px] border border-[var(--border-hairline)] md:block">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm leading-relaxed">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                  {block.table.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-3.5 py-2.5 font-semibold text-[var(--text-primary)]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {block.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="align-top">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 ${
                          cIdx === 0
                            ? 'w-32 font-semibold text-[var(--text-primary)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
  }
}

export function SelfTestTab({
  selectedQuestionId,
  onSelectQuestion,
  questionStatuses,
  selfTests,
  onSaveDraft,
  onGradeSelfTest,
}: SelfTestTabProps) {
  const question = useMemo(
    () => QUESTIONS.find((q) => q.id === selectedQuestionId) ?? QUESTIONS[0],
    [selectedQuestionId],
  );

  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [showOutlineHint, setShowOutlineHint] = useState<boolean>(false);
  const [justGraded, setJustGraded] = useState<SelfTestRating | null>(null);

  // Reset answer reveal when changing question
  useEffect(() => {
    setShowAnswer(false);
    setShowOutlineHint(false);
    setJustGraded(null);
  }, [question.id]);

  const record = selfTests[question.id];
  const draft = record?.draft ?? '';
  const currentStatus =
    questionStatuses[question.id] ?? question.defaultStatus;

  const pickRandomQuestion = () => {
    const others = QUESTIONS.filter((q) => q.id !== question.id);
    const chosen =
      others[Math.floor(Math.random() * others.length)] ?? QUESTIONS[0];
    onSelectQuestion(chosen.id);
  };

  const handleGrade = (rating: SelfTestRating) => {
    onGradeSelfTest(question.id, rating);
    setJustGraded(rating);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header + Question Picker */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Tự kiểm tra nhanh
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Nhìn tiêu đề, tự nhớ và viết nháp dàn ý chính, sau đó mở nội dung gốc để đối chiếu và tự chấm.
            </p>
          </div>

          <button
            type="button"
            onClick={pickRandomQuestion}
            className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:min-h-[40px] sm:w-auto"
          >
            <Shuffle className="h-4 w-4 text-[var(--accent)]" />
            <span>Chọn câu ngẫu nhiên</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Chọn câu hỏi tự kiểm tra"
          className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap"
        >
          {QUESTIONS.map((q) => {
            const active = q.id === question.id;
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectQuestion(q.id)}
                className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-[5px] border px-3 py-2 text-center text-sm font-medium transition-colors sm:min-h-[40px] sm:px-3.5 sm:py-1.5 ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {q.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Prompt + Draft card */}
      <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-7">
        <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {question.code} · Trạng thái:{' '}
              <span className="font-medium text-[var(--text-primary)]">
                {QUESTION_STATUS_META[currentStatus].label}
              </span>
              {record?.lastRating && (
                <>
                  {' '}
                  · Gần nhất:{' '}
                  <span className="font-medium text-[var(--text-primary)]">
                    {RATING_LABEL[record.lastRating]}
                  </span>
                </>
              )}
            </p>
            <h2 className="font-editorial mt-1.5 text-xl font-semibold leading-snug text-[var(--text-primary)] sm:text-2xl">
              {question.code}. {question.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowOutlineHint((v) => !v)}
            className="inline-flex min-h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1.5 text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px] sm:w-auto"
          >
            <List className="h-4 w-4" />
            <span>{showOutlineHint ? 'Ẩn gợi ý mục' : 'Gợi ý tên mục'}</span>
          </button>
        </div>

        {showOutlineHint && (
          <div className="mt-4 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 sm:p-4">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Các mục lớn cần nhớ trong {question.code}:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-[var(--text-primary)]">
              {question.sections.map((s) => (
                <li key={s.id}>{s.heading}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 space-y-2 sm:mt-5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="self-test-draft"
              className="text-sm font-medium text-[var(--text-secondary)]"
            >
              Viết nháp những ý bạn nhớ được
            </label>
            {draft.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSaveDraft(question.id, '')}
                className="min-h-[36px] cursor-pointer px-1 text-xs text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                Xóa nháp
              </button>
            )}
          </div>
          <textarea
            id="self-test-draft"
            rows={6}
            value={draft}
            onChange={(e) => onSaveDraft(question.id, e.target.value)}
            placeholder="Gạch đầu dòng các luận điểm chính, bảng so sánh, nguyên tắc, bước tổ chức hoạt động và tiêu chí bảng kiểm..."
            className="w-full resize-y rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5 text-base leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] sm:p-4"
          />
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setShowAnswer((v) => !v)}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[5px] bg-[var(--accent)] px-5 py-2 text-base font-medium text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] sm:min-h-[44px] sm:w-auto"
          >
            {showAnswer ? (
              <>
                <EyeOff className="h-4 w-4" />
                <span>Ẩn đáp án</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                <span>Xem đáp án gốc</span>
              </>
            )}
          </button>

          <span className="text-xs text-[var(--text-muted)]">
            {draft.trim()
              ? `${draft.trim().split(/\s+/).length} từ trong bản nháp · Đã tự lưu`
              : 'Nhẩm trong đầu hoặc gõ nháp rồi bấm Xem đáp án'}
          </span>
        </div>
      </section>

      {/* Self-grading bar + Full Verbatim Reference Content */}
      {showAnswer && (
        <div className="space-y-5 sm:space-y-6">
          {/* Self-rating panel */}
          <section
            aria-label="Tự chấm mức độ nhớ"
            className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-4 sm:p-5"
          >
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                  Tự chấm sau khi đối chiếu
                </h3>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  Tự động cập nhật trạng thái của {question.code} trên trang Tổng quan.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={() => handleGrade('good')}
                  className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[5px] border px-2 py-2 transition-opacity hover:opacity-90 sm:min-h-[42px] sm:flex-row sm:gap-1 sm:px-4 ${
                    justGraded === 'good'
                      ? 'border-[var(--status-good-text)] bg-[var(--status-good-bg)] text-[var(--status-good-text)]'
                      : 'border-[var(--status-good-border)] bg-[var(--status-good-bg)] text-[var(--status-good-text)]'
                  }`}
                >
                  <span className="text-sm font-semibold">Tốt</span>
                  <span className="text-[11px] opacity-85 sm:text-sm sm:font-semibold">
                    <span className="hidden sm:inline">· </span>Đã thuộc
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGrade('okay')}
                  className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[5px] border px-2 py-2 transition-opacity hover:opacity-90 sm:min-h-[42px] sm:flex-row sm:gap-1 sm:px-4 ${
                    justGraded === 'okay'
                      ? 'border-[var(--status-warn-text)] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]'
                      : 'border-[var(--status-warn-border)] bg-[var(--status-warn-bg)] text-[var(--status-warn-text)]'
                  }`}
                >
                  <span className="text-sm font-semibold">Tạm</span>
                  <span className="text-[11px] opacity-85 sm:text-sm sm:font-semibold">
                    <span className="hidden sm:inline">· </span>Cần ôn
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGrade('poor')}
                  className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-[5px] border px-2 py-2 transition-opacity hover:opacity-90 sm:min-h-[42px] sm:flex-row sm:gap-1 sm:px-4 ${
                    justGraded === 'poor'
                      ? 'border-[var(--status-bad-text)] bg-[var(--status-bad-bg)] text-[var(--status-bad-text)]'
                      : 'border-[var(--status-bad-border)] bg-[var(--status-bad-bg)] text-[var(--status-bad-text)]'
                  }`}
                >
                  <span className="text-sm font-semibold">Chưa</span>
                  <span className="text-[11px] opacity-85 sm:text-sm sm:font-semibold">
                    <span className="hidden sm:inline">· </span>Đang học
                  </span>
                </button>
              </div>
            </div>

            {justGraded && (
              <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--status-good-text)]">
                  <Check className="h-4 w-4 shrink-0" />
                  Đã lưu tự chấm ({RATING_LABEL[justGraded]}) cho {question.code}.
                </span>
                <button
                  type="button"
                  onClick={pickRandomQuestion}
                  className="self-start cursor-pointer font-medium text-[var(--accent)] underline-offset-4 hover:underline sm:self-auto"
                >
                  Kiểm tra câu ngẫu nhiên khác →
                </button>
              </div>
            )}
          </section>

          {/* Verbatim original content */}
          <article className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-8">
            <div className="border-b border-[var(--border-hairline)] pb-3">
              <p className="text-xs font-medium text-[var(--accent)]">
                Nội dung gốc để đối chiếu (trích nguyên văn từ ptdh.md)
              </p>
              <h2 className="font-editorial mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                {question.code}. {question.title}
              </h2>
            </div>

            <div className="mt-5 space-y-7 sm:mt-6 sm:space-y-8">
              {question.sections.map((section) => (
                <section key={section.id}>
                  <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                    {section.heading}
                  </h3>
                  <div className="mt-2">
                    {section.blocks.map((block, bIdx) =>
                      renderBlock(block, bIdx),
                    )}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
