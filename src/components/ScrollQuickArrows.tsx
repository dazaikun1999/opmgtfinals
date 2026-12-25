import { useEffect, useRef, useState } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

function getScrollTarget(): HTMLElement | Window {
  const main = document.querySelector('main');
  if (main instanceof HTMLElement) {
    const style = window.getComputedStyle(main);
    const isScrollableY =
      (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
      main.scrollHeight > main.clientHeight + 4;
    if (isScrollableY) {
      return main;
    }
  }
  return window;
}

function performScroll(direction: 'top' | 'bottom') {
  const target = getScrollTarget();
  if (target instanceof HTMLElement) {
    target.scrollTo({
      top: direction === 'top' ? 0 : target.scrollHeight,
      behavior: 'smooth',
    });
  } else {
    const scrollingEl = document.scrollingElement || document.documentElement;
    const bottom = Math.max(
      scrollingEl.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    window.scrollTo({
      top: direction === 'top' ? 0 : bottom,
      behavior: 'smooth',
    });
  }
}

/**
 * Compact floating Scroll-to-Top / Scroll-to-Bottom control with slow, fluid
 * organic "cell division" (800ms ease-out) and "cell merge" (850ms ease-in-out)
 * gooey membrane animations.
 */
export function ScrollQuickArrows() {
  const [isExpanded, setIsExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const isTouchInteractionRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  // Close when tapping/clicking outside or pressing Escape
  useEffect(() => {
    if (!isExpanded) return;

    const handleOutside = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setIsExpanded(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setIsExpanded(false);
      }
    };

    document.addEventListener('pointerdown', handleOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded]);

  const handleMouseEnter = () => {
    clearCloseTimer();
    isTouchInteractionRef.current = false;
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    if (isTouchInteractionRef.current) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsExpanded(false);
      closeTimerRef.current = null;
    }, 100);
  };

  const handleRestingClick = () => {
    clearCloseTimer();
    isTouchInteractionRef.current = true;
    setIsExpanded((prev) => !prev);
  };

  const handleScrollAction = (direction: 'top' | 'bottom') => {
    performScroll(direction);
    if (isTouchInteractionRef.current) {
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(() => {
        setIsExpanded(false);
        closeTimerRef.current = null;
      }, 220);
    }
  };

  // Asymmetric organic timing: fluid ease-out on divide (800ms), syrupy ease-in-out on merge (850ms)
  const membraneTransition = isExpanded
    ? 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1)'
    : 'transform 850ms cubic-bezier(0.4, 0, 0.2, 1)';

  const daughterTransition = isExpanded
    ? 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, color 200ms ease, box-shadow 200ms ease'
    : 'transform 850ms cubic-bezier(0.4, 0, 0.2, 1), opacity 650ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms ease, color 200ms ease, box-shadow 200ms ease';

  const restingIconTransition = isExpanded
    ? 'opacity 250ms cubic-bezier(0.22, 1, 0.36, 1), transform 350ms cubic-bezier(0.22, 1, 0.36, 1)'
    : 'opacity 500ms cubic-bezier(0.4, 0, 0.2, 1) 200ms, transform 500ms cubic-bezier(0.4, 0, 0.2, 1) 200ms';

  return (
    <>
      {/* Hidden inline SVG gooey filter (must NOT use display: none so browsers keep it active) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <filter id="scroll-cell-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Fixed bottom-right anchor (clears mobile dock on < lg) */}
      <div
        ref={rootRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="no-print fixed right-5 bottom-24 lg:right-6 lg:bottom-6 z-30 flex items-center justify-center w-[48px] h-[108px] select-none pointer-events-none"
        role="group"
        aria-label="Quick scroll controls"
      >
        {/* Continuous zero-flicker hit area spanning full divided height */}
        <div
          aria-hidden="true"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-auto ${
            isExpanded ? 'h-[122px] w-[56px]' : 'h-[48px] w-[48px]'
          }`}
        />

        {/* Layer 1: Gooey dividing outer membrane (SVG filtered, generous p-8 -m-8 padding prevents blur clipping) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_3px_10px_rgba(20,20,19,0.12)] dark:drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
        >
          <div
            className="relative flex items-center justify-center p-8 -m-8"
            style={{ filter: 'url(#scroll-cell-goo)' }}
          >
            <div className="relative h-[42px] w-[42px]">
              {/* Top daughter membrane */}
              <div
                style={{
                  transform: isExpanded ? 'translateY(-28px)' : 'translateY(0px)',
                  transition: membraneTransition,
                }}
                className="absolute inset-0 rounded-full bg-[#F2EDE6] dark:bg-[#181B22] will-change-transform motion-reduce:!transition-none"
              />
              {/* Bottom daughter membrane */}
              <div
                style={{
                  transform: isExpanded ? 'translateY(28px)' : 'translateY(0px)',
                  transition: membraneTransition,
                }}
                className="absolute inset-0 rounded-full bg-[#F2EDE6] dark:bg-[#181B22] will-change-transform motion-reduce:!transition-none"
              />
            </div>
          </div>
        </div>

        {/* Layer 2: Crisp unfiltered foreground interactive buttons */}
        <div className="relative flex h-[42px] w-[42px] items-center justify-center">
          {/* Top Daughter Button (Scroll to Top) */}
          <button
            type="button"
            onClick={() => handleScrollAction('top')}
            aria-label="Scroll to top"
            title="Scroll to top"
            tabIndex={isExpanded ? 0 : -1}
            style={{
              transform: isExpanded
                ? 'translateY(-28px) scale(1)'
                : 'translateY(0px) scale(0.6)',
              transition: daughterTransition,
            }}
            className={`absolute flex h-9 w-9 items-center justify-center rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] shadow-sm hover:bg-[#141413] hover:text-white dark:hover:bg-[#F3EFE9] dark:hover:text-[#141413] hover:shadow-md active:scale-90 will-change-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] motion-reduce:!transition-none ${
              isExpanded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <ChevronUp className="h-4 w-4" strokeWidth={2.25} />
          </button>

          {/* Bottom Daughter Button (Scroll to Bottom) */}
          <button
            type="button"
            onClick={() => handleScrollAction('bottom')}
            aria-label="Scroll to bottom"
            title="Scroll to bottom"
            tabIndex={isExpanded ? 0 : -1}
            style={{
              transform: isExpanded
                ? 'translateY(28px) scale(1)'
                : 'translateY(0px) scale(0.6)',
              transition: daughterTransition,
            }}
            className={`absolute flex h-9 w-9 items-center justify-center rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] shadow-sm hover:bg-[#141413] hover:text-white dark:hover:bg-[#F3EFE9] dark:hover:text-[#141413] hover:shadow-md active:scale-90 will-change-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] motion-reduce:!transition-none ${
              isExpanded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <ChevronDown className="h-4 w-4" strokeWidth={2.25} />
          </button>

          {/* Single Resting Cell Button (40px x 40px) — opens on hover or touch tap */}
          <button
            type="button"
            onClick={handleRestingClick}
            onFocus={handleMouseEnter}
            aria-label={isExpanded ? 'Close scroll controls' : 'Open scroll controls'}
            aria-expanded={isExpanded}
            title="Scroll options"
            style={{
              transition: restingIconTransition,
            }}
            className={`absolute flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-[#232730] text-[#141413] dark:text-[#F3EFE9] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] dark:focus-visible:ring-[#F3EFE9] motion-reduce:!transition-none ${
              isExpanded
                ? 'opacity-0 scale-50 pointer-events-none'
                : 'opacity-100 scale-100 pointer-events-auto'
            }`}
          >
            <ChevronsUpDown className="h-4 w-4" strokeWidth={2.1} />
          </button>
        </div>
      </div>
    </>
  );
}
