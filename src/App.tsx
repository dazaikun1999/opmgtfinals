import React, { useEffect, useState } from 'react';
import {
  Moon,
  Sun,
  Layers,
  Gauge,
  GitBranch,
  Boxes,
  LayoutGrid,
  Sigma,
  Compass,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react';
import { ALL_EXAM_TABLES, ALL_FLASHCARDS, ALL_FORMULAS, CHAPTERS } from './data';
import type { ActiveView, BookmarkEntry, ChapterId, StudySettings } from './types/study';
import { Sidebar } from './components/Sidebar';
import { StudyReader } from './components/StudyReader';
import { FormulaHub } from './components/FormulaHub';
import { InteractiveFrameworks } from './components/InteractiveFrameworks';
import { ExamTablesHub } from './components/ExamTablesHub';
import { PracticeHub } from './components/PracticeHub';
import { BookmarksView, SettingsView } from './components/BookmarksSettings';
import { PrintExportModal } from './components/PrintExportModal';
import { DotRingCursor } from './components/DotRingCursor';
import { ScrollQuickArrows } from './components/ScrollQuickArrows';
import { runWavyThemeTransition } from './components/WavyThemeTransition';
import {
  DEFAULT_SETTINGS,
  loadBookmarks,
  loadMasteredCards,
  loadSettings,
  loadVisited,
  saveBookmarks,
  saveMasteredCards,
  saveSettings,
  saveThemePreference,
  saveVisited,
} from './utils/storage';

const CHAPTER_ICONS: Record<ChapterId, React.ElementType> = {
  ch1: Layers,
  ch2: Gauge,
  ch3: GitBranch,
  ch4: Boxes,
};

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<ChapterId>('ch1');
  const [homeFilter, setHomeFilter] = useState<'all' | ChapterId>('all');
  const [frameworksInitialChapter, setFrameworksInitialChapter] = useState<ChapterId>('ch2');
  const [printOpen, setPrintOpen] = useState(false);

  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => loadBookmarks());
  const [visitedSections, setVisitedSections] = useState<string[]>(() => loadVisited());
  const [masteredCards, setMasteredCards] = useState<string[]>(() => loadMasteredCards());
  const [settings, setSettings] = useState<StudySettings>(() => loadSettings());

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveVisited(visitedSections);
  }, [visitedSections]);

  useEffect(() => {
    saveMasteredCards(masteredCards);
  }, [masteredCards]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const applyTheme = (nextDark: boolean) => {
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    saveThemePreference(nextDark);
  };

  const handleToggleTheme = () => {
    runWavyThemeTransition(!isDark, applyTheme);
  };

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: ChapterId, sectionId?: string) => {
    setSelectedChapterId(chapterId);
    setActiveView('reader');
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenFrameworks = (chapterId: ChapterId) => {
    setFrameworksInitialChapter(chapterId);
    setActiveView('frameworks');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (entry: Omit<BookmarkEntry, 'savedAt'>) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === entry.id);
      if (exists) return prev.filter((b) => b.id !== entry.id);
      return [{ ...entry, savedAt: new Date().toISOString() }, ...prev];
    });
  };

  const handleToggleVisited = (sectionId: string) => {
    setVisitedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    );
  };

  const handleToggleMastered = (cardId: string) => {
    setMasteredCards((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleOpenBookmark = (entry: BookmarkEntry) => {
    if (entry.kind === 'section') {
      handleOpenChapter(entry.chapterId, entry.targetId);
    } else if (entry.kind === 'formula') {
      handleNavigate('formulas');
    } else {
      handleNavigate('tables');
    }
  };

  const handleResetProgress = () => {
    setBookmarks([]);
    setVisitedSections([]);
    setMasteredCards([]);
    setSettings(DEFAULT_SETTINGS);
  };

  const visibleChapters =
    homeFilter === 'all' ? CHAPTERS : CHAPTERS.filter((ch) => ch.id === homeFilter);

  return (
    <div className="min-h-screen flex bg-[#FAF8F5] text-[#171717] dark:bg-[#101216] dark:text-[#F3F4F6]">
      <DotRingCursor />
      {/* Left Navigation Rail (Desktop) + Bottom Dock (Mobile) */}
      <Sidebar
        activeView={activeView}
        isDark={isDark}
        bookmarkCount={bookmarks.length}
        onNavigate={handleNavigate}
        onOpenPrint={() => setPrintOpen(true)}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Area — NO right sidebar column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar: Bold "Study Guide" on left, ONLY circular elevating Theme toggle on right */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-4 bg-[#FAF8F5]/90 dark:bg-[#101216]/90 backdrop-blur-md border-b border-black/[0.04] dark:border-white/[0.05]">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="text-lg sm:text-xl font-bold tracking-[-0.025em] text-[#171717] dark:text-[#F3F4F6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Study Guide
          </button>

          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#171717] shadow-[0_4px_14px_-4px_rgba(23,23,23,0.16)] border border-black/[0.06] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_22px_-6px_rgba(23,23,23,0.22)] dark:bg-[#181B22] dark:text-[#F3F4F6] dark:border-white/[0.1] dark:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.5)] cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun className="h-[19px] w-[19px]" strokeWidth={1.9} />
            ) : (
              <Moon className="h-[19px] w-[19px]" strokeWidth={1.9} />
            )}
          </button>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-24 lg:pb-12">
          {activeView === 'home' && (
            <div className="space-y-9">
              {/* Hero Title */}
              <div className="space-y-3 max-w-2xl">
                <h1
                  className="text-[clamp(2.25rem,4.6vw,3.65rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#171717] dark:text-[#F3F4F6]"
                  style={{ textWrap: 'balance' }}
                >
                  Operations Management
                </h1>
                <p className="text-[1rem] sm:text-[1.06rem] leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
                  Four complete chapter guides with verbatim notes, textbook-sharp equations,
                  interactive simulators, exam matrices, and active recall tools.
                </p>
              </div>

              {/* Filter Pill Bar matching reference aesthetic */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setHomeFilter('all')}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    homeFilter === 'all'
                      ? 'bg-[#171717] text-[#FAF8F5] shadow-[0_6px_16px_-6px_rgba(23,23,23,0.4)] dark:bg-[#F3F4F6] dark:text-[#101216]'
                      : 'bg-white text-[#45433F] border border-black/[0.06] hover:bg-[#F2EDE6] dark:bg-[#181B22] dark:text-[#B9BFC9] dark:border-white/[0.08] dark:hover:bg-[#222732]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" strokeWidth={2} />
                  <span>All</span>
                </button>

                {CHAPTERS.map((ch) => {
                  const Icon = CHAPTER_ICONS[ch.id];
                  const active = homeFilter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setHomeFilter(ch.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#171717] text-[#FAF8F5] shadow-[0_6px_16px_-6px_rgba(23,23,23,0.4)] dark:bg-[#F3F4F6] dark:text-[#101216]'
                          : 'bg-white text-[#45433F] border border-black/[0.06] hover:bg-[#F2EDE6] dark:bg-[#181B22] dark:text-[#B9BFC9] dark:border-white/[0.08] dark:hover:bg-[#222732]'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                      <span>{ch.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Section Header + 2x2 Pastel Chapter Cards */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[1.05rem] font-semibold text-[#171717] dark:text-[#F3F4F6]">
                    Chapters
                  </h2>
                  <span className="text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF] tabular-nums">
                    {visibleChapters.length} {visibleChapters.length === 1 ? 'module' : 'modules'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {visibleChapters.map((ch, idx) => {
                    const Icon = CHAPTER_ICONS[ch.id];
                    const readCount = ch.sections.filter((s) =>
                      visitedSections.includes(s.id)
                    ).length;

                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleOpenChapter(ch.id)}
                        style={{
                          backgroundColor: isDark ? ch.theme.darkBg : ch.theme.cardBg,
                          animationDelay: `${idx * 85}ms`,
                        }}
                        className="card-slide-up group relative flex min-h-[212px] flex-col justify-between rounded-[28px] p-6 sm:p-7 text-left border border-black/[0.04] dark:border-white/[0.07] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(23,23,23,0.22)] dark:hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.55)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] dark:focus-visible:ring-white"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/85 dark:bg-black/25 text-[#171717] dark:text-[#F3F4F6] shadow-sm">
                              <Icon className="h-[18px] w-[18px]" strokeWidth={1.95} />
                            </span>
                            <span className="text-xs font-semibold text-[#171717]/80 dark:text-white/80 truncate">
                              Chapter {ch.number} · {ch.tabLabel}
                            </span>
                          </div>

                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/60 dark:bg-black/20 text-[#171717] dark:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                          </span>
                        </div>

                        <div className="my-5 space-y-2">
                          <h3 className="text-[1.42rem] sm:text-[1.58rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#171717] dark:text-[#FAF8F5]">
                            {ch.title}
                          </h3>
                          <p className="text-[0.875rem] leading-relaxed text-[#2F2B28]/85 dark:text-white/75 line-clamp-2">
                            {ch.summaryIntro}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs font-medium text-[#171717]/70 dark:text-white/70 tabular-nums">
                          {ch.isStub ? (
                            <span>Interactive studio ready · Notes in Step 2</span>
                          ) : (
                            <span>
                              {ch.sections.length} sections · {ch.examTables.length} tables
                              {ch.formulas.length > 0 ? ` · ${ch.formulas.length} formulas` : ''}
                            </span>
                          )}
                          {!ch.isStub && (
                            <span>
                              {readCount}/{ch.sections.length} read
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Quick Tools Strip */}
              <section className="space-y-4 pt-2">
                <h2 className="text-[1.05rem] font-semibold text-[#171717] dark:text-[#F3F4F6]">
                  Study Tools
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      view: 'formulas' as ActiveView,
                      title: 'Formula Hub',
                      meta: `${ALL_FORMULAS.length} indexed · Self-quiz hide`,
                      Icon: Sigma,
                    },
                    {
                      view: 'frameworks' as ActiveView,
                      title: 'Interactive Studio',
                      meta: 'BEP, AON, Crashing, EOQ & EPQ',
                      Icon: Compass,
                    },
                    {
                      view: 'tables' as ActiveView,
                      title: 'Exam Tables Hub',
                      meta: `${ALL_EXAM_TABLES.length} matrices searchable`,
                      Icon: LayoutGrid,
                    },
                    {
                      view: 'practice' as ActiveView,
                      title: 'Flashcards & Quiz',
                      meta: `${ALL_FLASHCARDS.length} cards ready`,
                      Icon: GraduationCap,
                    },
                  ].map(({ view, title, meta, Icon }) => (
                    <button
                      key={view}
                      type="button"
                      onClick={() => handleNavigate(view)}
                      className="group flex flex-col justify-between rounded-[22px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(23,23,23,0.18)] cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2EDE6] dark:bg-[#1E222B] text-[#171717] dark:text-[#F3F4F6]">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#7A756C] group-hover:text-[#171717] dark:group-hover:text-white transition-colors" />
                      </div>
                      <div className="mt-4 space-y-0.5">
                        <div className="text-[0.98rem] font-bold text-[#171717] dark:text-[#F3F4F6]">
                          {title}
                        </div>
                        <div className="text-xs text-[#6B675F] dark:text-[#9CA3AF] tabular-nums">
                          {meta}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeView === 'reader' && (
            <StudyReader
              chapterId={selectedChapterId}
              isDark={isDark}
              fontSize={settings.fontSize}
              bookmarks={bookmarks}
              visitedSections={visitedSections}
              onSelectChapter={(id) => {
                setSelectedChapterId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onToggleBookmark={handleToggleBookmark}
              onToggleVisited={handleToggleVisited}
              onOpenPrint={() => setPrintOpen(true)}
              onOpenFormulaHub={() => handleNavigate('formulas')}
              onOpenFrameworks={handleOpenFrameworks}
            />
          )}

          {activeView === 'formulas' && (
            <FormulaHub
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              onJumpToChapter={handleOpenChapter}
              onOpenFrameworks={handleOpenFrameworks}
            />
          )}

          {activeView === 'frameworks' && (
            <InteractiveFrameworks
              key={frameworksInitialChapter}
              initialChapter={frameworksInitialChapter}
            />
          )}

          {activeView === 'tables' && (
            <ExamTablesHub
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              onJumpToChapter={handleOpenChapter}
            />
          )}

          {activeView === 'practice' && (
            <PracticeHub
              masteredCardIds={masteredCards}
              onToggleMastered={handleToggleMastered}
            />
          )}

          {activeView === 'bookmarks' && (
            <BookmarksView
              bookmarks={bookmarks}
              onRemoveBookmark={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
              onOpenBookmark={handleOpenBookmark}
              onClearAll={() => setBookmarks([])}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              settings={settings}
              isDark={isDark}
              onUpdateSettings={setSettings}
              onToggleTheme={handleToggleTheme}
              onResetProgress={handleResetProgress}
              onJumpToChapter={handleOpenChapter}
            />
          )}
        </main>
      </div>

      {/* Print & Export Modal */}
      <PrintExportModal
        open={printOpen}
        currentChapterId={selectedChapterId}
        onClose={() => setPrintOpen(false)}
      />

      {/* Floating Cell-Division Scroll Arrows */}
      <ScrollQuickArrows />
    </div>
  );
}
