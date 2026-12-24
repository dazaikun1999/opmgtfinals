import React from 'react';
import { Trash2, ArrowUpRight, Bookmark, Moon, Sun, RotateCcw } from 'lucide-react';
import type { BookmarkEntry, ChapterId, ReaderFontSize, StudySettings } from '../types/study';
import { CHAPTERS } from '../data';

interface BookmarksViewProps {
  bookmarks: BookmarkEntry[];
  onRemoveBookmark: (id: string) => void;
  onOpenBookmark: (entry: BookmarkEntry) => void;
  onClearAll: () => void;
}

export function BookmarksView({
  bookmarks,
  onRemoveBookmark,
  onOpenBookmark,
  onClearAll,
}: BookmarksViewProps) {
  return (
    <section className="fade-in-up space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
            <span>Saved Locally</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{bookmarks.length} bookmarks</span>
          </div>
          <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
            Bookmarks
          </h2>
        </div>

        {bookmarks.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-full bg-[#F2EDE6] px-4 py-2 text-xs font-semibold text-[#52504C] hover:text-[#171717] dark:bg-[#1E222B] dark:text-[#B9BFC9] cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {bookmarks.length === 0 ? (
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-10 text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2EDE6] dark:bg-[#1E222B] text-[#52504C] dark:text-[#B9BFC9]">
            <Bookmark className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
            No bookmarks saved yet
          </h3>
          <p className="text-sm text-[#52504C] dark:text-[#A1A7B3]">
            Click the bookmark icon on any section, formula, or exam table to pin it here for quick
            pre-exam review.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bookmarks.map((item) => {
            const chapter = CHAPTERS.find((c) => c.id === item.chapterId);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-[24px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-5 gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
                    {item.kind.charAt(0).toUpperCase() + item.kind.slice(1)} ·{' '}
                    {chapter ? `Ch ${chapter.number}: ${chapter.tabLabel}` : ''}
                  </div>
                  <h3 className="text-[1.02rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#52504C] dark:text-[#A1A7B3] line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-black/[0.05] dark:border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => onOpenBookmark(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] dark:text-white cursor-pointer"
                  >
                    <span>Jump to item</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(item.id)}
                    aria-label="Remove bookmark"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] text-[#52504C] hover:text-[#8C2626] dark:text-[#A1A7B3] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

interface SettingsViewProps {
  settings: StudySettings;
  isDark: boolean;
  onUpdateSettings: (next: StudySettings) => void;
  onToggleTheme: () => void;
  onResetProgress: () => void;
  onJumpToChapter: (id: ChapterId) => void;
}

export function SettingsView({
  settings,
  isDark,
  onUpdateSettings,
  onToggleTheme,
  onResetProgress,
}: SettingsViewProps) {
  return (
    <section className="fade-in-up space-y-7 max-w-2xl">
      <div className="space-y-2">
        <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
          Settings
        </h2>
        <p className="text-[0.98rem] text-[#52504C] dark:text-[#A1A7B3]">
          Customize reading typography, theme preference, and local study progress.
        </p>
      </div>

      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] divide-y divide-black/[0.06] dark:divide-white/[0.08]">
        {/* Theme */}
        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F3F4F6]">Appearance</h3>
            <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">
              Currently using {isDark ? 'Dark Mode' : 'Light Mode'}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-4 py-2 text-xs font-semibold text-[#171717] dark:text-white cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span>{isDark ? 'Switch to Light' : 'Switch to Dark'}</span>
          </button>
        </div>

        {/* Font size */}
        <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F3F4F6]">
              Reader Font Size
            </h3>
            <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">
              Adjust body text size inside the Study Reader
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] p-1">
            {(
              [
                { id: 'sm', label: 'Small' },
                { id: 'md', label: 'Medium' },
                { id: 'lg', label: 'Large' },
              ] as { id: ReaderFontSize; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, fontSize: opt.id })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  settings.fontSize === opt.id
                    ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                    : 'text-[#52504C] dark:text-[#A1A7B3]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reset local progress */}
        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <h3 className="text-sm font-bold text-[#171717] dark:text-[#F3F4F6]">
              Reset Local Study Data
            </h3>
            <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">
              Clears read checkmarks, mastered flashcards, and saved bookmarks from this browser
            </p>
          </div>
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECEC] dark:bg-[#3A2327] px-4 py-2 text-xs font-semibold text-[#7E2E32] dark:text-[#F8C7C8] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </section>
  );
}
