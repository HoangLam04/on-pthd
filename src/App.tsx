import { useState } from 'react';
import { FlashcardTab } from './components/FlashcardTab';
import { Header } from './components/Header';
import { MindMapTab } from './components/MindMapTab';
import { OverviewTab } from './components/OverviewTab';
import { SelfTestTab } from './components/SelfTestTab';
import { useStudyStore } from './hooks/useStudyStore';
import type { AppTab } from './types';

export default function App() {
  const {
    state,
    toggleTheme,
    setQuestionStatus,
    toggleStudyDay,
    updateStudyDayTask,
    rateFlashcard,
    saveSelfTestDraft,
    gradeSelfTest,
    resetAllProgress,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [mindMapQuestionId, setMindMapQuestionId] = useState<number>(1);
  const [flashcardFilter, setFlashcardFilter] = useState<number | 'all'>('all');
  const [selfTestQuestionId, setSelfTestQuestionId] = useState<number>(1);

  const handleJumpToQuestion = (tab: AppTab, questionId: number) => {
    if (tab === 'mindmap') {
      setMindMapQuestionId(questionId);
    } else if (tab === 'flashcards') {
      setFlashcardFilter(questionId);
    } else if (tab === 'selftest') {
      setSelfTestQuestionId(questionId);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-5 sm:px-6 md:py-10">
        {activeTab === 'overview' && (
          <OverviewTab
            questionStatuses={state.questionStatuses}
            studyPlan={state.studyPlan}
            flashcardProgress={state.flashcardProgress}
            onChangeStatus={setQuestionStatus}
            onToggleDay={toggleStudyDay}
            onUpdateDayTask={updateStudyDayTask}
            onResetAll={resetAllProgress}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}

        {activeTab === 'mindmap' && (
          <MindMapTab
            selectedQuestionId={mindMapQuestionId}
            onSelectQuestion={setMindMapQuestionId}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardTab
            selectedQuestionFilter={flashcardFilter}
            onSelectQuestionFilter={setFlashcardFilter}
            flashcardProgress={state.flashcardProgress}
            onRateCard={rateFlashcard}
          />
        )}

        {activeTab === 'selftest' && (
          <SelfTestTab
            selectedQuestionId={selfTestQuestionId}
            onSelectQuestion={setSelfTestQuestionId}
            questionStatuses={state.questionStatuses}
            selfTests={state.selfTests}
            onSaveDraft={saveSelfTestDraft}
            onGradeSelfTest={gradeSelfTest}
          />
        )}
      </main>
    </div>
  );
}
