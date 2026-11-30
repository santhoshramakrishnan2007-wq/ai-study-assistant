export interface Note {
  title: string;
  definition: string;
  keyPoints: string[];
  takeaways: string[];
}

export interface MCQuestion {
  id: string;
  type: 'mcq';
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface ShortQuestion {
  id: string;
  type: 'short';
  question: string;
  answer: string;
}

export type Question = MCQuestion | ShortQuestion;

export interface StudyContent {
  notes: Note;
  questions: Question[];
}

export interface HistoryEntry {
  topic: string;
  timestamp: number;
}

export type View = 'dashboard' | 'history' | 'flashcards' | 'quiz' | 'settings';
