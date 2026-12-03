import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { QUESTIONS } from '../data';
import type { MindMapNode } from '../types';

interface MindMapTabProps {
  selectedQuestionId: number;
  onSelectQuestion: (id: number) => void;
}

type MindMapMode = 'view' | 'quiz';
type MindMapLayout = 'horizontal' | 'vertical';

interface EdgeLine {
  id: string;
  d: string;
}

function collectNodeIds(node: MindMapNode): string[] {
  const ids = [node.id];
  if (node.children) {
    for (const child of node.children) {
      ids.push(...collectNodeIds(child));
    }
  }
  return ids;
}

function collectQuizTargetIds(node: MindMapNode, depth = 0): string[] {
  const ids: string[] = [];
  if (depth >= 2 || (depth === 1 && Boolean(node.detail))) {
    ids.push(node.id);
  }
  if (node.children) {
    for (const child of node.children) {
      ids.push(...collectQuizTargetIds(child, depth + 1));
    }
  }
  return ids;
}

function collectParentChildPairs(
  node: MindMapNode,
  collapsed: Set<string>,
): Array<[string, string]> {
  const pairs: Array<[string, string]> = [];
  if (!node.children || node.children.length === 0 || collapsed.has(node.id)) {
    return pairs;
  }
  for (const child of node.children) {
    pairs.push([node.id, child.id]);
    pairs.push(...collectParentChildPairs(child, collapsed));
  }
  return pairs;
}

export function MindMapTab({
  selectedQuestionId,
  onSelectQuestion,
}: MindMapTabProps) {
  const question = useMemo(
    () => QUESTIONS.find((q) => q.id === selectedQuestionId) ?? QUESTIONS[0],
    [selectedQuestionId],
  );

  const [mode, setMode] = useState<MindMapMode>('view');
  const [layout, setLayout] = useState<MindMapLayout>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? 'vertical'
      : 'horizontal',
  );
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const [zoom, setZoom] = useState<number>(1);
  const [edges, setEdges] = useState<EdgeLine[]>([]);
  const [svgSize, setSvgSize] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const isPanningRef = useRef<boolean>(false);
  const panStartRef = useRef<{ x: number; y: number; left: number; top: number }>({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
  });

  // Reset collapse/reveal states when switching question
  useEffect(() => {
    setCollapsed(new Set());
    setRevealed(new Set());
    setZoom(1);
  }, [question.id]);

  const quizTargets = useMemo(
    () => collectQuizTargetIds(question.mindMap),
    [question.mindMap],
  );

  const revealedCount = useMemo(
    () => quizTargets.filter((id) => revealed.has(id)).length,
    [quizTargets, revealed],
  );

  const toggleCollapse = useCallback((nodeId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const toggleReveal = useCallback((nodeId: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const expandAll = () => setCollapsed(new Set());

  const collapseToLevel1 = () => {
    const level1WithChildren =
      question.mindMap.children
        ?.filter((c) => c.children && c.children.length > 0)
        .map((c) => c.id) ?? [];
    setCollapsed(new Set(level1WithChildren));
  };

  const revealAll = () => setRevealed(new Set(quizTargets));
  const hideAll = () => setRevealed(new Set());

  // Compute Bezier SVG paths in horizontal layout
  const recomputeEdges = useCallback(() => {
    if (layout !== 'horizontal' || !canvasRef.current) {
      setEdges([]);
      return;
    }
    const container = canvasRef.current;
    const cRect = container.getBoundingClientRect();
    const pairs = collectParentChildPairs(question.mindMap, collapsed);
    const nextEdges: EdgeLine[] = [];

    for (const [parentId, childId] of pairs) {
      const pEl = container.querySelector(
        `[data-mm-node="${parentId}"]`,
      ) as HTMLElement | null;
      const chEl = container.querySelector(
        `[data-mm-node="${childId}"]`,
      ) as HTMLElement | null;
      if (!pEl || !chEl) continue;

      const pRect = pEl.getBoundingClientRect();
      const chRect = chEl.getBoundingClientRect();

      const x1 = (pRect.right - cRect.left) / zoom;
      const y1 = (pRect.top + pRect.height / 2 - cRect.top) / zoom;
      const x2 = (chRect.left - cRect.left) / zoom;
      const y2 = (chRect.top + chRect.height / 2 - cRect.top) / zoom;
      const dx = Math.max(24, (x2 - x1) * 0.52);

      nextEdges.push({
        id: `${parentId}->${childId}`,
        d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
      });
    }

    setSvgSize({
      w: container.scrollWidth,
      h: container.scrollHeight,
    });
    setEdges(nextEdges);
  }, [layout, question.mindMap, collapsed, zoom]);

  useLayoutEffect(() => {
    recomputeEdges();
  }, [recomputeEdges, mode, revealed, question.id]);

  useEffect(() => {
    if (layout !== 'horizontal' || !canvasRef.current) return;
    const observer = new ResizeObserver(() => {
      recomputeEdges();
    });
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [layout, recomputeEdges]);

  // Pointer drag-to-pan on horizontal stage
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (layout !== 'horizontal') return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    const vp = viewportRef.current;
    if (!vp) return;
    isPanningRef.current = true;
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      left: vp.scrollLeft,
      top: vp.scrollTop,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPanningRef.current || !viewportRef.current) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    viewportRef.current.scrollLeft = panStartRef.current.left - dx;
    viewportRef.current.scrollTop = panStartRef.current.top - dy;
  };

  const handleMouseUpOrLeave = () => {
    isPanningRef.current = false;
  };

  const renderNodeCard = (
    node: MindMapNode,
    depth: number,
    siblingIndex: number,
  ) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isCollapsed = collapsed.has(node.id);
    const isRoot = depth === 0;
    const isQuiz = mode === 'quiz';
    const isHiddenWhole = isQuiz && depth >= 2 && !revealed.has(node.id);
    const isHiddenDetail =
      isQuiz && depth === 1 && Boolean(node.detail) && !revealed.has(node.id);
    const isRevealedInQuiz =
      isQuiz && (depth >= 2 || (depth === 1 && Boolean(node.detail))) && revealed.has(node.id);

    const cardWidthClass =
      layout === 'horizontal'
        ? isRoot
          ? 'w-[185px] sm:w-[220px]'
          : depth === 1
            ? 'w-[215px] sm:w-[250px]'
            : 'w-[245px] sm:w-[300px]'
        : 'w-full';

    const handleCardClick = () => {
      if (isQuiz && (depth >= 2 || (depth === 1 && Boolean(node.detail)))) {
        toggleReveal(node.id);
      } else if (hasChildren) {
        toggleCollapse(node.id);
      }
    };

    return (
      <div
        data-mm-node={node.id}
        className={`relative z-10 shrink-0 rounded-[6px] border transition-colors ${cardWidthClass} ${
          isRoot
            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
            : isHiddenWhole
              ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
              : isRevealedInQuiz
                ? 'border-[var(--accent-border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
        }`}
      >
        <div className="flex items-start gap-1.5 p-3 sm:gap-2 sm:p-3.5">
          <button
            type="button"
            onClick={handleCardClick}
            className="min-h-[40px] flex-1 cursor-pointer text-left sm:min-h-[32px]"
          >
            {isHiddenWhole ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-sm font-medium text-[var(--text-secondary)]">
                  <span>Ý phụ {siblingIndex + 1}</span>
                  <span className="text-xs text-[var(--accent)]">
                    Chạm để lật
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  Tự nhớ lại nội dung rồi chạm để kiểm tra
                </p>
              </div>
            ) : (
              <div>
                <div
                  className={`${
                    isRoot
                      ? 'font-editorial text-base font-semibold leading-snug sm:text-lg'
                      : depth === 1
                        ? 'font-editorial text-base font-semibold leading-snug text-[var(--text-primary)]'
                        : 'text-[15px] font-semibold leading-snug text-[var(--text-primary)]'
                  }`}
                >
                  {node.label}
                </div>

                {node.detail &&
                  (isHiddenDetail ? (
                    <div className="mt-2 rounded-[4px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-2 text-xs text-[var(--accent)] sm:py-1.5">
                      Chạm để lật nội dung tóm tắt
                    </div>
                  ) : (
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isRoot
                          ? 'opacity-90'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {node.detail}
                    </p>
                  ))}
              </div>
            )}
          </button>

          {hasChildren && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleCollapse(node.id);
              }}
              aria-expanded={!isCollapsed}
              aria-label={
                isCollapsed
                  ? `Mở nhánh ${node.label}`
                  : `Thu gọn nhánh ${node.label}`
              }
              className={`-mr-1 -mt-1 inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] transition-colors sm:m-0 sm:min-h-[36px] sm:min-w-[36px] ${
                isRoot
                  ? 'text-[var(--accent-contrast)] hover:bg-black/10'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {hasChildren && isCollapsed && (
          <div
            className={`border-t px-3 py-1.5 text-xs sm:px-3.5 ${
              isRoot
                ? 'border-white/20 opacity-85'
                : 'border-[var(--border-hairline)] text-[var(--text-muted)]'
            }`}
          >
            Đã thu gọn {node.children!.length} nhánh con
          </div>
        )}
      </div>
    );
  };

  const renderHorizontalBranch = (
    node: MindMapNode,
    depth = 0,
    siblingIndex = 0,
  ) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isCollapsed = collapsed.has(node.id);

    return (
      <div key={node.id} className="flex items-center gap-7 sm:gap-12">
        {renderNodeCard(node, depth, siblingIndex)}
        {hasChildren && !isCollapsed && (
          <div className="branch-children flex flex-col gap-3 sm:gap-3.5">
            {node.children!.map((child, idx) =>
              renderHorizontalBranch(child, depth + 1, idx),
            )}
          </div>
        )}
      </div>
    );
  };

  const renderVerticalBranch = (
    node: MindMapNode,
    depth = 0,
    siblingIndex = 0,
  ) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isCollapsed = collapsed.has(node.id);

    return (
      <div key={node.id} className="space-y-2.5">
        {renderNodeCard(node, depth, siblingIndex)}
        {hasChildren && !isCollapsed && (
          <div className="branch-children ml-2.5 space-y-2.5 border-l border-[var(--border-hairline)] pl-3 sm:ml-6 sm:pl-5">
            {node.children!.map((child, idx) =>
              renderVerticalBranch(child, depth + 1, idx),
            )}
          </div>
        )}
      </div>
    );
  };

  const totalNodes = useMemo(
    () => collectNodeIds(question.mindMap).length,
    [question.mindMap],
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header + question selector */}
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Sơ đồ tư duy
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Thu/mở nhánh để hệ thống ý chính; bật Tự kiểm tra để ẩn nhánh và chạm lật sau khi tự nhớ.
            </p>
          </div>
          <div className="font-mono-num text-xs text-[var(--text-muted)]">
            {mode === 'quiz'
              ? `Đã lật ${revealedCount}/${quizTargets.length} nhánh`
              : `${totalNodes} nút kiến thức`}
          </div>
        </div>

        {/* Question selector buttons: symmetric 3x2 grid on mobile, inline row on desktop */}
        <div
          role="tablist"
          aria-label="Chọn câu hỏi cho sơ đồ tư duy"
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

        {/* Controls toolbar */}
        <div className="flex flex-col gap-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          {/* Mode switch: Xem / Tự kiểm tra */}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div
              role="group"
              aria-label="Chế độ sơ đồ"
              className="grid grid-cols-2 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5 sm:inline-flex"
            >
              <button
                type="button"
                onClick={() => setMode('view')}
                className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-[36px] sm:py-1 ${
                  mode === 'view'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Eye className="h-4 w-4" />
                <span>Xem</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('quiz');
                  setRevealed(new Set());
                }}
                className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-[36px] sm:py-1 ${
                  mode === 'quiz'
                    ? 'bg-[var(--bg-surface)] text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <EyeOff className="h-4 w-4" />
                <span>Tự kiểm tra</span>
              </button>
            </div>

            {mode === 'quiz' && (
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-1.5">
                <button
                  type="button"
                  onClick={hideAll}
                  className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] px-3 py-1.5 text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                >
                  Ẩn tất cả
                </button>
                <button
                  type="button"
                  onClick={revealAll}
                  className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] px-3 py-1.5 text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                >
                  Hiện tất cả
                </button>
              </div>
            )}
          </div>

          {/* Layout & branch actions */}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={expandAll}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1.5 text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Mở hết</span>
              </button>
              <button
                type="button"
                onClick={collapseToLevel1}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] px-2.5 py-1.5 text-sm text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Thu gọn</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Hướng sơ đồ"
                className="grid flex-1 grid-cols-2 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-0.5 text-sm sm:inline-flex sm:flex-none"
              >
                <button
                  type="button"
                  onClick={() => setLayout('vertical')}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 py-1 font-medium transition-colors sm:min-h-[34px] ${
                    layout === 'vertical'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Cây dọc
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('horizontal')}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 py-1 font-medium transition-colors sm:min-h-[34px] ${
                    layout === 'horizontal'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Cây ngang
                </button>
              </div>

              {layout === 'horizontal' && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) =>
                        Math.max(0.6, Number((z - 0.1).toFixed(2))),
                      )
                    }
                    aria-label="Thu nhỏ sơ đồ"
                    className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px] sm:min-w-[38px]"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    title="Đặt lại 100%"
                    className="font-mono-num min-h-[40px] cursor-pointer rounded-[5px] border border-[var(--border-hairline)] px-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoom((z) =>
                        Math.min(1.25, Number((z + 0.1).toFixed(2))),
                      )
                    }
                    aria-label="Phóng to sơ đồ"
                    className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-[5px] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px] sm:min-w-[38px]"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const vp = viewportRef.current;
                      if (!vp || svgSize.w <= 0) {
                        setZoom(1);
                        return;
                      }
                      const available = vp.clientWidth - 48;
                      const fitted = Math.max(
                        0.6,
                        Math.min(1, Number((available / svgSize.w).toFixed(2))),
                      );
                      setZoom(fitted);
                      vp.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:min-h-[38px]"
                  >
                    Vừa khung
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mind Map Canvas */}
      {layout === 'horizontal' ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span className="sm:hidden">
              Vuốt ngang để xem nhánh hoặc chuyển Cây dọc
            </span>
            <span className="hidden sm:inline">
              Kéo chuột sang ngang để di chuyển sơ đồ · Bấm &ldquo;Vừa khung&rdquo; để thu gọn vừa màn hình
            </span>
          </div>
          <div
            ref={viewportRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className="no-scrollbar cursor-grab touch-pan-x touch-pan-y overflow-x-auto overflow-y-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-4 active:cursor-grabbing sm:p-6"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <div
              style={{
                width: svgSize.w > 0 ? `${Math.ceil(svgSize.w * zoom)}px` : undefined,
                height: svgSize.h > 0 ? `${Math.ceil(svgSize.h * zoom)}px` : undefined,
              }}
            >
              <div
                ref={canvasRef}
                className="relative inline-block min-w-max origin-top-left py-2 pr-6"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                }}
              >
                {/* SVG Bezier branches */}
                <svg
                  aria-hidden="true"
                  width={svgSize.w}
                  height={svgSize.h}
                  className="pointer-events-none absolute inset-0 overflow-visible"
                >
                  {edges.map((edge) => (
                    <path
                      key={edge.id}
                      d={edge.d}
                      fill="none"
                      stroke="var(--border-strong)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  ))}
                </svg>

                {renderHorizontalBranch(question.mindMap, 0, 0)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 sm:p-5">
          {renderVerticalBranch(question.mindMap, 0, 0)}
        </div>
      )}
    </div>
  );
}
