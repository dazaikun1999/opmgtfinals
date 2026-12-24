import React, { useMemo, useState } from 'react';
import {
  Search,
  Eye,
  EyeOff,
  Bookmark,
  BookmarkCheck,
  ArrowUpRight,
  Sigma,
  RotateCcw,
} from 'lucide-react';
import { CHAPTERS, ALL_FORMULAS } from '../data';
import type { BookmarkEntry, ChapterId, FormulaItem } from '../types/study';
import { MathFormula } from './MathFormula';

interface FormulaHubProps {
  bookmarks: BookmarkEntry[];
  onToggleBookmark: (entry: Omit<BookmarkEntry, 'savedAt'>) => void;
  onJumpToChapter: (chapterId: ChapterId, sectionId?: string) => void;
  onOpenFrameworks: (chapterId: ChapterId) => void;
}

type FormulaFilter = 'all' | 'ch2' | 'ch3' | 'ch4';

const FILTER_OPTIONS: { id: FormulaFilter; label: string }[] = [
  { id: 'all', label: 'All Formulas' },
  { id: 'ch2', label: 'Capacity Planning' },
  { id: 'ch3', label: 'Project Management' },
  { id: 'ch4', label: 'JIT & Inventory' },
];

export function FormulaHub({
  bookmarks,
  onToggleBookmark,
  onJumpToChapter,
  onOpenFrameworks,
}: FormulaHubProps) {
  const [filter, setFilter] = useState<FormulaFilter>('all');
  const [query, setQuery] = useState('');
  const [quizHideMode, setQuizHideMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedExampleId, setExpandedExampleId] = useState<string | null>(null);

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === 'formula').map((b) => b.targetId)),
    [bookmarks]
  );

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FORMULAS.filter((f) => {
      if (filter !== 'all' && f.chapterId !== filter) return false;
      if (!q) return true;
      return (
        f.concept.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.variableKey.toLowerCase().includes(q) ||
        f.plainText.toLowerCase().includes(q) ||
        (f.quickExample ?? '').toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleQuizMode = () => {
    setQuizHideMode((prev) => {
      if (!prev) setRevealedIds({});
      return !prev;
    });
  };

  const handleBookmark = (formula: FormulaItem) => {
    onToggleBookmark({
      id: `formula:${formula.id}`,
      kind: 'formula',
      chapterId: formula.chapterId,
      title: formula.concept,
      subtitle: `${formula.chapterShortTitle} · ${formula.plainText}`,
      targetId: formula.id,
    });
  };

  const selectedChapterMeta = filter === 'all' ? null : CHAPTERS.find((c) => c.id === filter);
  const countForFilter = (id: FormulaFilter) =>
    id === 'all' ? ALL_FORMULAS.length : ALL_FORMULAS.filter((f) => f.chapterId === id).length;

  return (
    <section className="fade-in-up space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
            <span>Master Reference</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{ALL_FORMULAS.length} formulas indexed</span>
          </div>
          <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
            Formula Hub
          </h2>
          <p className="text-[0.98rem] leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
            Search every equation across quantitative chapters, inspect variable keys and worked
            examples, or hide formulas to quiz yourself before the exam.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleQuizMode}
          className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5 ${
            quizHideMode
              ? 'bg-[#171717] text-[#FAF8F5] shadow-[0_8px_20px_-8px_rgba(23,23,23,0.45)] dark:bg-[#F3F4F6] dark:text-[#101216]'
              : 'bg-[#F2EDE6] text-[#171717] hover:bg-[#E7E0D6] dark:bg-[#1E222B] dark:text-[#F3F4F6] dark:hover:bg-[#272C38]'
          }`}
        >
          {quizHideMode ? (
            <>
              <Eye className="h-4 w-4" strokeWidth={2} />
              <span>Show All Formulas</span>
            </>
          ) : (
            <>
              <EyeOff className="h-4 w-4" strokeWidth={2} />
              <span>Quiz Self (Hide Formulas)</span>
            </>
          )}
        </button>
      </div>

      {/* Filter bar & search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter formulas by chapter"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            const count = countForFilter(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#171717] text-[#FAF8F5] dark:bg-[#F3F4F6] dark:text-[#101216]'
                    : 'bg-[#F2EDE6] text-[#45433F] hover:bg-[#E8E1D7] hover:text-[#171717] dark:bg-[#181B22] dark:text-[#B9BFC9] dark:hover:bg-[#232833] dark:hover:text-white'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'opacity-75' : 'text-[#78736A] dark:text-[#7E8594]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A756C] dark:text-[#8890A0]"
            strokeWidth={2}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concept, variable, or rule..."
            aria-label="Search formulas"
            className="w-full rounded-full bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.1] pl-10 pr-4 py-2.5 text-sm text-[#171717] dark:text-[#F3F4F6] placeholder:text-[#8B867D] dark:placeholder:text-[#707887] focus:outline-none focus:ring-2 focus:ring-[#171717]/20 dark:focus:ring-white/25 transition-colors"
          />
        </div>
      </div>

      {/* Empty / Stub chapter message */}
      {filteredFormulas.length === 0 ? (
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2EDE6] dark:bg-[#1E222B] text-[#52504C] dark:text-[#B9BFC9]">
            <Sigma className="h-6 w-6" />
          </div>
          {selectedChapterMeta?.isStub ? (
            <>
              <h3 className="text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                {selectedChapterMeta.title} formulas load in the next update
              </h3>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
                {selectedChapterMeta.stubNote}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenFrameworks(selectedChapterMeta.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E2D2B] dark:bg-[#F3F4F6] dark:text-[#101216] dark:hover:bg-white cursor-pointer"
                >
                  <span>Open Interactive Calculator</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-5 py-2.5 text-sm font-semibold text-[#171717] hover:bg-[#E7E0D6] dark:bg-[#1E222B] dark:text-[#F3F4F6] cursor-pointer"
                >
                  <span>View Available Formulas</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <h3 className="text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                No matching formulas found
              </h3>
              <p className="text-sm text-[#52504C] dark:text-[#A1A7B3]">
                Try searching for &ldquo;BEP&rdquo;, &ldquo;Efficiency&rdquo;, &ldquo;Cushion&rdquo;, or &ldquo;Profit&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] px-4 py-2 text-sm font-semibold text-[#171717] hover:bg-[#E7E0D6] dark:bg-[#1E222B] dark:text-[#F3F4F6] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredFormulas.map((formula, idx) => {
            const chapter = CHAPTERS.find((c) => c.id === formula.chapterId)!;
            const isHidden = quizHideMode && !revealedIds[formula.id];
            const isSaved = bookmarkedIds.has(formula.id);
            const isExampleOpen = expandedExampleId === formula.id;

            return (
              <article
                key={formula.id}
                style={{ animationDelay: `${Math.min(idx * 45, 280)}ms` }}
                className="card-slide-up flex flex-col justify-between rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 shadow-[0_6px_24px_-16px_rgba(23,23,23,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  {/* Top metadata line (unboxed, clean separators) */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
                        <span>{chapter.tabLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formula.category}</span>
                      </div>
                      <h3 className="text-[1.08rem] font-bold tracking-[-0.015em] text-[#171717] dark:text-[#F3F4F6]">
                        {formula.concept}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookmark(formula)}
                      aria-label={isSaved ? 'Remove formula bookmark' : 'Bookmark formula'}
                      title={isSaved ? 'Bookmarked' : 'Bookmark formula'}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#171717] text-[#FAF8F5] dark:bg-[#F3F4F6] dark:text-[#101216]'
                          : 'bg-[#F2EDE6] text-[#52504C] hover:bg-[#E7E0D6] hover:text-[#171717] dark:bg-[#1E222B] dark:text-[#A1A7B3] dark:hover:text-white'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Bookmark className="h-4 w-4" strokeWidth={2} />
                      )}
                    </button>
                  </div>

                  {/* Equation display surface */}
                  <div
                    className={`relative flex min-h-[96px] items-center justify-center overflow-x-auto rounded-2xl px-5 py-4 transition-colors ${
                      formula.chapterId === 'ch2'
                        ? 'bg-[#FEF2E2] dark:bg-[#382B1E]/65'
                        : formula.chapterId === 'ch3'
                          ? 'bg-[#F0ECFE] dark:bg-[#28233D]/70'
                          : 'bg-[#E6FAEF] dark:bg-[#1D352B]/70'
                    }`}
                  >
                    {isHidden ? (
                      <button
                        type="button"
                        onClick={() => toggleReveal(formula.id)}
                        className="inline-flex items-center gap-2 rounded-full bg-white/95 dark:bg-[#101216]/90 px-4 py-2 text-xs font-semibold text-[#171717] dark:text-[#F3F4F6] shadow-sm hover:scale-[1.02] transition-transform cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Recall formula first — click to reveal</span>
                      </button>
                    ) : (
                      <MathFormula expression={formula.expression} size="md" />
                    )}
                  </div>

                  {/* Variable key */}
                  <p className="text-[0.875rem] leading-relaxed text-[#52504C] dark:text-[#B0B6C2]">
                    <span className="font-semibold text-[#171717] dark:text-[#E5E7EB]">
                      Variable key:{' '}
                    </span>
                    {formula.variableKey}
                  </p>

                  {/* Optional expandable quick example */}
                  {isExampleOpen && formula.quickExample && (
                    <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#111419] px-4 py-3 text-[0.85rem] leading-relaxed text-[#383632] dark:text-[#CBD5E1]">
                      <span className="font-semibold text-[#171717] dark:text-white">
                        Worked check:{' '}
                      </span>
                      {formula.quickExample}
                    </div>
                  )}
                </div>

                {/* Footer actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/[0.06] dark:border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    {formula.quickExample && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedExampleId(isExampleOpen ? null : formula.id)
                        }
                        className="text-xs font-semibold text-[#45433F] hover:text-[#171717] dark:text-[#B0B6C2] dark:hover:text-white underline decoration-black/20 dark:decoration-white/25 underline-offset-4 cursor-pointer"
                      >
                        {isExampleOpen ? 'Hide quick example' : 'Quick example'}
                      </button>
                    )}
                    {quizHideMode && !isHidden && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(formula.id)}
                        className="text-xs font-semibold text-[#6B675F] hover:text-[#171717] dark:text-[#9CA3AF] dark:hover:text-white cursor-pointer"
                      >
                        Hide again
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenFrameworks(formula.chapterId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] dark:text-[#F3F4F6] hover:opacity-75 cursor-pointer"
                    >
                      <span>Try calculator</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    {formula.workedRef && (
                      <button
                        type="button"
                        onClick={() => onJumpToChapter(formula.chapterId)}
                        className="text-xs font-medium text-[#6B675F] hover:text-[#171717] dark:text-[#9CA3AF] dark:hover:text-white cursor-pointer"
                      >
                        Open chapter
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
