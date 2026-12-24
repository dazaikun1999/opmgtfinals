export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4';

export type ActiveView =
  | 'home'
  | 'reader'
  | 'frameworks'
  | 'formulas'
  | 'tables'
  | 'practice'
  | 'bookmarks'
  | 'settings';

export type ReaderFontSize = 'sm' | 'md' | 'lg';

export interface ChapterTheme {
  id: ChapterId;
  cardBg: string;
  softBg: string;
  darkBg: string;
  accentTextLight: string;
  accentTextDark: string;
  borderLight: string;
  borderDark: string;
  pillActiveLight: string;
  pillActiveDark: string;
}

export interface TableBlockData {
  id: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: (string | { text: string; formulaId?: string; highlight?: 'positive' | 'negative' | 'neutral' })[][];
  footnote?: string;
}

export interface RichListItem {
  lead?: string;
  text: string;
  subItems?: RichListItem[];
  example?: string;
}

export interface WorkedStep {
  label: string;
  formula?: FormulaExpression;
  explanation?: string;
  result?: string;
}

export interface WorkedExampleData {
  id: string;
  title: string;
  setup: string;
  inputs?: string[];
  steps?: WorkedStep[];
  table?: TableBlockData;
  decision?: {
    answer: string;
    why: string;
  };
  note?: string;
}

/**
 * Structured, dependency-free typographic math AST.
 * Renders crisp stacked fractions, radical square-root bars, subscripts,
 * superscripts, summations, and Greek symbols with ZERO raw LaTeX dollar signs.
 */
export type MathNode =
  | string
  | { type: 'frac'; num: MathNode[]; den: MathNode[] }
  | { type: 'sqrt'; content: MathNode[] }
  | { type: 'sub'; base: MathNode | string; sub: string }
  | { type: 'sup'; base: MathNode | string; sup: string }
  | { type: 'subsup'; base: MathNode | string; sub: string; sup: string }
  | { type: 'paren'; content: MathNode[]; tall?: boolean }
  | { type: 'sum'; sub?: string; content?: MathNode[] }
  | { type: 'op'; symbol: string }
  | { type: 'var'; name: string }
  | { type: 'text'; value: string; bold?: boolean }
  | { type: 'arrow' };

export type FormulaExpression = MathNode[];

export interface FormulaItem {
  id: string;
  chapterId: ChapterId;
  chapterShortTitle: string;
  concept: string;
  category: string;
  expression: FormulaExpression;
  plainText: string;
  htmlFormula: string;
  variableKey: string;
  quickExample?: string;
  workedRef?: string;
}

export type ContentBlock =
  | { type: 'paragraph'; text: string; lead?: string }
  | { type: 'definition'; term: string; text: string; items?: RichListItem[] }
  | { type: 'subheading'; text: string }
  | { type: 'list'; style: 'bullet' | 'numbered'; items: RichListItem[] }
  | { type: 'example'; label?: string; text: string; items?: RichListItem[] }
  | { type: 'callout'; tone: 'info' | 'warning' | 'key'; title?: string; text: string; items?: RichListItem[] }
  | { type: 'table'; table: TableBlockData }
  | { type: 'formulaBlock'; title?: string; label?: string; expression: FormulaExpression; note?: string; plainText?: string }
  | { type: 'workedExample'; example: WorkedExampleData }
  | { type: 'divider' };

export interface StudySection {
  id: string;
  numberLabel?: string;
  title: string;
  blocks: ContentBlock[];
}

export interface FlashcardItem {
  id: string;
  chapterId: ChapterId;
  topic: string;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterData {
  id: ChapterId;
  number: number;
  tabLabel: string;
  title: string;
  subtitle: string;
  summaryIntro: string;
  theme: ChapterTheme;
  isStub?: boolean;
  stubNote?: string;
  sections: StudySection[];
  formulas: FormulaItem[];
  examTables: TableBlockData[];
  takeaways: string[];
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface BookmarkEntry {
  id: string;
  kind: 'section' | 'formula' | 'table';
  chapterId: ChapterId;
  title: string;
  subtitle: string;
  targetId: string;
  savedAt: string;
}

export interface StudySettings {
  fontSize: ReaderFontSize;
  showWorkedHints: boolean;
  autoMarkVisited: boolean;
}
