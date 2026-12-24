import type {
  ChapterData,
  ChapterId,
  FlashcardItem,
  FormulaItem,
  QuizQuestion,
  TableBlockData,
} from '../types/study';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';

export const CHAPTERS: ChapterData[] = [chapter1, chapter2, chapter3, chapter4];

export const CHAPTER_MAP: Record<ChapterId, ChapterData> = {
  ch1: chapter1,
  ch2: chapter2,
  ch3: chapter3,
  ch4: chapter4,
};

export function getChapter(id: ChapterId): ChapterData {
  return CHAPTER_MAP[id];
}

export const ALL_FORMULAS: FormulaItem[] = CHAPTERS.flatMap((ch) => ch.formulas);

export interface ExamTableWithChapter {
  chapterId: ChapterId;
  chapterNumber: number;
  chapterLabel: string;
  table: TableBlockData;
}

export const ALL_EXAM_TABLES: ExamTableWithChapter[] = CHAPTERS.flatMap((ch) =>
  ch.examTables.map((table) => ({
    chapterId: ch.id,
    chapterNumber: ch.number,
    chapterLabel: ch.tabLabel,
    table,
  }))
);

export const ALL_FLASHCARDS: FlashcardItem[] = CHAPTERS.flatMap((ch) => ch.flashcards);

export const ALL_QUIZ: QuizQuestion[] = CHAPTERS.flatMap((ch) => ch.quiz);
