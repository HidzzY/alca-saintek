export type SubjectId = 'matematika' | 'fisika' | 'kimia';

export type NavTab = 'beranda' | 'materi' | 'latihan' | 'alat' | 'tersimpan';

export type ToolTab = 'kalkulator' | 'konverter' | 'periodik' | 'rumus';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accentHex: string;
}

export interface KeyConcept {
  heading: string;
  body: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  note: string;
  variables?: string;
}

export interface ExampleStep {
  explanation: string;
  latex?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  problemLatex?: string;
  steps: ExampleStep[];
  finalAnswer: string;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  order: number;
  title: string;
  level: 'SMP' | 'SMP–SMA' | 'Dasar SMA';
  durationMinutes: number;
  summary: string;
  intro: string[];
  keyConcepts: KeyConcept[];
  formulas: FormulaItem[];
  examples: WorkedExample[];
  tips: string[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  difficulty: 'Mudah' | 'Sedang' | 'Menantang';
  question: string;
  formulaLatex?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationLatex?: string;
}

export type ElementCategory =
  | 'nonlogam'
  | 'gas-mulia'
  | 'alkali'
  | 'alkali-tanah'
  | 'metaloid'
  | 'halogen'
  | 'logam-transisi'
  | 'logam-pascatransisi';

export interface PeriodicElement {
  number: number;
  symbol: string;
  nameId: string;
  nameEn: string;
  mass: string;
  group: string;
  period: number;
  gridCol: number;
  gridRow: number;
  category: ElementCategory;
  phase: 'Padat' | 'Cair' | 'Gas';
  shells: string;
  uses: string;
}

export interface BestScoreRecord {
  score: number; // 0..100
  correct: number;
  total: number;
  date: string; // YYYY-MM-DD
}

export interface UserProgress {
  completedChapters: string[];
  bookmarkedChapters: string[];
  lastOpenedChapterId: string | null;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  streakDays: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  bestScores: Partial<Record<SubjectId, BestScoreRecord>>;
}

export interface FlatFormula extends FormulaItem {
  subjectId: SubjectId;
  chapterId: string;
  chapterTitle: string;
}

export interface ContentSubjectBundle extends SubjectInfo {
  chapters: Chapter[];
  questions: Question[];
}

export interface ContentVersionInfo {
  version: number;
  updatedAt: string;
}

export interface ContentBundle extends ContentVersionInfo {
  subjects: ContentSubjectBundle[];
  elements?: PeriodicElement[];
}

