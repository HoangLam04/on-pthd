import {
  ClipboardCheck,
  GitBranch,
  Layers,
  LayoutDashboard,
  Moon,
  Sun,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { AppTab, ThemeMode } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  mobileLabel: string;
  icon: ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'overview',
    label: 'Tổng quan',
    mobileLabel: 'Tổng quan',
    icon: LayoutDashboard,
  },
  {
    id: 'mindmap',
    label: 'Sơ đồ',
    mobileLabel: 'Sơ đồ',
    icon: GitBranch,
  },
  {
    id: 'flashcards',
    label: 'Flashcard',
    mobileLabel: 'Flashcard',
    icon: Layers,
  },
  {
    id: 'selftest',
    label: 'Tự kiểm tra',
    mobileLabel: 'Kiểm tra',
    icon: ClipboardCheck,
  },
];

export function Header({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <>
      <header className="border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/95 backdrop-blur-sm md:sticky md:top-0 md:z-30">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 md:gap-8 md:py-3">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className="font-editorial min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap text-lg font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            Ôn thi PTDH
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single theme action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Chuyển sang giao diện tối'
                  : 'Chuyển sang giao diện sáng'
              }
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] md:min-h-[40px]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4 text-[var(--text-secondary)]" />
                  <span>Tối</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-[var(--text-secondary)]" />
                  <span>Sáng</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fixed bottom thumb-zone tab bar */}
      <nav
        aria-label="Điều hướng di động"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[58px] cursor-pointer flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] active:bg-[var(--bg-subtle)]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 top-0 h-[2px] bg-[var(--accent)]"
                  />
                )}
                <Icon className="h-[19px] w-[19px]" />
                <span className="whitespace-nowrap text-[11px] font-medium leading-none">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
