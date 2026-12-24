import React from 'react';
import {
  BookOpen,
  Printer,
  Home,
  Compass,
  Sigma,
  LayoutGrid,
  GraduationCap,
  Bookmark,
  Moon,
  Sun,
  Settings,
} from 'lucide-react';
import type { ActiveView } from '../types/study';

interface SidebarProps {
  activeView: ActiveView;
  isDark: boolean;
  bookmarkCount: number;
  onNavigate: (view: ActiveView) => void;
  onOpenPrint: () => void;
  onToggleTheme: () => void;
}

interface NavBtnProps {
  label: string;
  active?: boolean;
  badge?: number;
  onClick: () => void;
  children: React.ReactNode;
}

function RailButton({ label, active, badge, onClick, children }: NavBtnProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] dark:focus-visible:ring-white ${
        active
          ? 'bg-[#171717] text-[#FAF8F5] shadow-[0_8px_20px_-6px_rgba(23,23,23,0.45)] dark:bg-[#F3F4F6] dark:text-[#101216] dark:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)]'
          : 'bg-white/90 text-[#45433F] shadow-[0_2px_8px_-2px_rgba(23,23,23,0.08)] hover:bg-white hover:text-[#171717] hover:shadow-[0_8px_18px_-6px_rgba(23,23,23,0.18)] dark:bg-[#1E222B] dark:text-[#B9BFC9] dark:shadow-none dark:hover:bg-[#272C38] dark:hover:text-white'
      }`}
    >
      {children}
      {typeof badge === 'number' && badge > 0 && (
        <span
          className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
            active
              ? 'bg-[#F7C6C7] text-[#171717]'
              : 'bg-[#171717] text-white dark:bg-[#DDD4FC] dark:text-[#171717]'
          }`}
        >
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );
}

export function Sidebar({
  activeView,
  isDark,
  bookmarkCount,
  onNavigate,
  onOpenPrint,
  onToggleTheme,
}: SidebarProps) {
  return (
    <>
      {/* Desktop pinned left vertical rail */}
      <aside
        aria-label="Study Guide Navigation"
        className="hidden lg:flex sticky top-0 h-screen w-[76px] shrink-0 flex-col items-center justify-between py-6 bg-[#F2EDE6] dark:bg-[#181B22] border-r border-black/[0.06] dark:border-white/[0.07] z-30 select-none"
      >
        {/* Top cluster: Brand mark + Reader + Print */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Operations Management Home"
            title="Operations Management Study Guide"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171717] text-[#FAF8F5] font-extrabold text-[15px] tracking-tight shadow-[0_6px_14px_-4px_rgba(23,23,23,0.3)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer dark:bg-[#F3F4F6] dark:text-[#101216]"
          >
            OM
          </button>

          <div className="my-1 h-px w-6 bg-black/10 dark:bg-white/10" aria-hidden="true" />

          <RailButton
            label="Study Reader"
            active={activeView === 'reader'}
            onClick={() => onNavigate('reader')}
          >
            <BookOpen className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>

          <RailButton label="Print & Export PDF" onClick={onOpenPrint}>
            <Printer className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>
        </div>

        {/* Middle cluster: Core study views */}
        <nav aria-label="Primary Views" className="flex flex-col items-center gap-3">
          <RailButton
            label="Home"
            active={activeView === 'home'}
            onClick={() => onNavigate('home')}
          >
            <Home className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>

          <RailButton
            label="Interactive Frameworks"
            active={activeView === 'frameworks'}
            onClick={() => onNavigate('frameworks')}
          >
            <Compass className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>

          <RailButton
            label="Formula Hub"
            active={activeView === 'formulas'}
            onClick={() => onNavigate('formulas')}
          >
            <Sigma className="h-[19px] w-[19px]" strokeWidth={2.1} />
          </RailButton>

          <RailButton
            label="Exam Tables Hub"
            active={activeView === 'tables'}
            onClick={() => onNavigate('tables')}
          >
            <LayoutGrid className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>

          <RailButton
            label="Flashcards & Quiz"
            active={activeView === 'practice'}
            onClick={() => onNavigate('practice')}
          >
            <GraduationCap className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>

          <RailButton
            label="Bookmarks"
            active={activeView === 'bookmarks'}
            badge={bookmarkCount}
            onClick={() => onNavigate('bookmarks')}
          >
            <Bookmark className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>
        </nav>

        {/* Bottom cluster: Theme + Settings */}
        <div className="flex flex-col items-center gap-3">
          <RailButton
            label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onClick={onToggleTheme}
          >
            {isDark ? (
              <Sun className="h-[19px] w-[19px]" strokeWidth={1.9} />
            ) : (
              <Moon className="h-[19px] w-[19px]" strokeWidth={1.9} />
            )}
          </RailButton>

          <RailButton
            label="Settings"
            active={activeView === 'settings'}
            onClick={() => onNavigate('settings')}
          >
            <Settings className="h-[19px] w-[19px]" strokeWidth={1.9} />
          </RailButton>
        </div>
      </aside>

      {/* Mobile Fixed Bottom Dock */}
      <nav
        aria-label="Mobile Study Navigation"
        className="mobile-bottom-dock lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F2EDE6]/95 dark:bg-[#181B22]/95 backdrop-blur-md border-t border-black/[0.08] dark:border-white/[0.09] px-2 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto flex max-w-lg items-center justify-around">
          {(
            [
              { id: 'home', label: 'Home', Icon: Home },
              { id: 'reader', label: 'Read', Icon: BookOpen },
              { id: 'formulas', label: 'Formulas', Icon: Sigma },
              { id: 'frameworks', label: 'Studio', Icon: Compass },
              { id: 'tables', label: 'Tables', Icon: LayoutGrid },
              { id: 'practice', label: 'Quiz', Icon: GraduationCap },
              { id: 'bookmarks', label: 'Saved', Icon: Bookmark },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                aria-label={label}
                className={`relative flex min-w-[44px] min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1.5 py-1 transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#171717] text-[#FAF8F5] dark:bg-[#F3F4F6] dark:text-[#101216]'
                    : 'text-[#52504C] dark:text-[#A1A7B3] hover:text-[#171717] dark:hover:text-white'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.1 : 1.85} />
                <span className="text-[10px] font-medium leading-none tracking-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
