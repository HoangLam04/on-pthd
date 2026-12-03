export type QuestionStatus =
  | 'not_started'
  | 'learning'
  | 'review_needed'
  | 'mastered';

export type LeitnerBox = 1 | 2 | 3;

export type SelfTestRating = 'good' | 'okay' | 'poor';

export type AppTab = 'overview' | 'mindmap' | 'flashcards' | 'selftest';

export type ThemeMode = 'light' | 'dark';

export interface ContentTable {
  headers: string[];
  rows: string[][];
}

export type ContentBlock =
  | { type: 'paragraph'; text: string; label?: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'table'; table: ContentTable }
  | { type: 'subheading'; text: string };

export interface ContentSection {
  id: string;
  heading: string;
  blocks: ContentBlock[];
}

export interface MindMapNode {
  id: string;
  label: string;
  detail?: string;
  children?: MindMapNode[];
}

export interface FlashcardItem {
  id: string;
  questionId: number;
  sectionLabel: string;
  front: string;
  back: string;
}

export interface QuestionData {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  defaultStatus: QuestionStatus;
  sections: ContentSection[];
  mindMap: MindMapNode;
  flashcards: FlashcardItem[];
}

export interface StudyPlanDay {
  id: string;
  dateIso: string; // YYYY-MM-DD
  dayLabel: string;
  task: string;
  completed: boolean;
}

export interface FlashcardProgress {
  box: LeitnerBox;
  lastRating?: 'forgot' | 'unsure' | 'remembered';
  reviews: number;
}

export interface SelfTestRecord {
  draft: string;
  lastRating?: SelfTestRating;
  updatedAt?: string;
}

export interface PersistedState {
  theme: ThemeMode;
  questionStatuses: Record<number, QuestionStatus>;
  studyPlan: StudyPlanDay[];
  flashcardProgress: Record<string, FlashcardProgress>;
  selfTests: Record<number, SelfTestRecord>;
}
