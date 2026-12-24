import React, { useMemo, useState } from 'react';
import { Search, Bookmark, BookmarkCheck, ArrowUpRight } from 'lucide-react';
import { ALL_EXAM_TABLES, CHAPTERS } from '../data';
import type { BookmarkEntry, ChapterId } from '../types/study';
import { DataTableView } from './StudyReader';

interface ExamTablesHubProps {
  bookmarks: BookmarkEntry[];
  onToggleBookmark: (entry: Omit<BookmarkEntry, 'savedAt'>) => void;
  onJumpToChapter: (chapterId: ChapterId) => void;
}

export function ExamTablesHub({
  bookmarks,
  onToggleBookmark,
  onJumpToChapter,
}: ExamTablesHubProps) {
  const [filter, setFilter] = useState<'all' | ChapterId>('all');
  const [query, setQuery] = useState('');

  const bookmarkedIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === 'table').map((b) => b.targetId)),
    [bookmarks]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_EXAM_TABLES.filter((item) => {
      if (filter !== 'all' && item.chapterId !== filter) return false;
      if (!q) return true;
      return (
        item.table.title.toLowerCase().includes(q) ||
        item.chapterLabel.toLowerCase().includes(q) ||
        item.table.headers.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section className="fade-in-up space-y-7">
      <div className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
          <span>Rapid Review</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{ALL_EXAM_TABLES.length} exam matrices</span>
        </div>
        <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
          Exam Tables Hub
        </h2>
        <p className="text-[0.98rem] leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
          Every comparison matrix, pros/cons breakdown, determinant chart, and feasibility table in
          one searchable view.
        </p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${
              filter === 'all'
                ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#181B22] dark:text-[#B9BFC9]'
            }`}
          >
            All Tables ({ALL_EXAM_TABLES.length})
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setFilter(ch.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer whitespace-nowrap ${
                filter === ch.id
                  ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                  : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#181B22] dark:text-[#B9BFC9]'
              }`}
            >
              Ch {ch.number} ({ch.examTables.length})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A756C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tables..."
            className="w-full rounded-full bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.1] pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#171717]/20 dark:focus:ring-white/25"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-8 text-center text-sm text-[#52504C] dark:text-[#A1A7B3]">
          {filter === 'ch3' || filter === 'ch4'
            ? 'Exam tables for this chapter will appear once full verbatim notes are populated in the next update.'
            : 'No tables matched your search.'}
        </div>
      ) : (
        <div className="space-y-8">
          {filtered.map((item) => {
            const isSaved = bookmarkedIds.has(item.table.id);
            return (
              <div key={`${item.chapterId}-${item.table.id}`} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
                    <span>Chapter {item.chapterNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.chapterLabel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToChapter(item.chapterId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#52504C] hover:text-[#171717] dark:text-[#A1A7B3] dark:hover:text-white cursor-pointer"
                    >
                      <span>Open chapter</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmark({
                          id: `table:${item.table.id}`,
                          kind: 'table',
                          chapterId: item.chapterId,
                          title: item.table.title,
                          subtitle: `Ch ${item.chapterNumber} · ${item.chapterLabel}`,
                          targetId: item.table.id,
                        })
                      }
                      aria-label={isSaved ? 'Remove table bookmark' : 'Bookmark table'}
                      className={`flex h-8 w-8 items-center justify-center rounded-full cursor-pointer ${
                        isSaved
                          ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                          : 'bg-[#F2EDE6] text-[#52504C] dark:bg-[#1E222B] dark:text-[#A1A7B3]'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
                <DataTableView table={item.table} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
