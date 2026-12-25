import { useEffect, useRef } from 'react';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="search"], input[type="number"], textarea, [contenteditable="true"]';
const CLICKABLE_SELECTOR = 'button, a, [role="button"], input[type="range"], [role="tab"]';

/**
 * Custom Dot & Ring Cursor (#05 specimen)
 * - Inner Dot: 7px × 7px solid burnt-orange (#EC5228), z-[9999], tracks mouse 1:1 with zero lag.
 * - Outer Ring: 30px × 30px hollow circle (1.75px border) in #141413 (light) / #F3EFE9 (dark), z-[9998],
 *   chasing the dot with delta-time-normalized elastic spring physics.
 * - ZERO React re-renders per frame (rAF + refs).
 * - Automatically disabled on touchscreens (pointer: coarse) and prefers-reduced-motion: reduce.
 */
export function DotRingCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || typeof window === 'undefined' || !window.matchMedia) return;

    const finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointerMQ.matches || reducedMotionMQ.matches) {
      return;
    }

    const root = document.documentElement;
    root.classList.add('dot-ring-active');

    let rafId = 0;
    let lastTime = performance.now();

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;
    let velX = 0;
    let velY = 0;

    let ringScale = 1;
    let dotScale = 1;
    let opacity = 0;

    let hasMoved = false;
    let isInside = true;
    let isPressed = false;
    let isOverClickable = false;
    let isOverText = false;

    const applyDotTransform = () => {
      dot.style.transform = `translate3d(${mouseX.toFixed(2)}px, ${mouseY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${dotScale.toFixed(3)})`;
    };

    const evaluateTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        isOverClickable = false;
        isOverText = false;
        return;
      }
      isOverText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
      isOverClickable = !isOverText && Boolean(target.closest(CLICKABLE_SELECTOR));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        ringX = mouseX;
        ringY = mouseY;
        velX = 0;
        velY = 0;
        hasMoved = true;
      }
      isInside = true;
      evaluateTarget(e.target);
      // Instant 1:1 dot placement on every pointer move (zero lag)
      applyDotTransform();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      mouseX = e.clientX;
      mouseY = e.clientY;
      evaluateTarget(e.target);
      applyDotTransform();
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handlePointerOver = (e: PointerEvent) => {
      evaluateTarget(e.target);
    };

    const handleMouseLeave = () => {
      isInside = false;
      isPressed = false;
    };

    const handleMouseEnter = () => {
      isInside = true;
    };

    const handleBlur = () => {
      isInside = false;
      isPressed = false;
    };

    const handleMediaChange = () => {
      if (!finePointerMQ.matches || reducedMotionMQ.matches) {
        root.classList.remove('dot-ring-active');
        dot.style.opacity = '0';
        ring.style.opacity = '0';
      } else {
        root.classList.add('dot-ring-active');
      }
    };

    // Elastic spring constants tuned for silky trail + gentle settle around center dot
    const stiffness = 0.14;
    const damping = 0.72;

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 16.6667, 0.2), 2.5);
      lastTime = now;

      // Delta-time-normalized spring physics for the outer ring
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      const dampingPow = Math.pow(damping, dt);

      velX = (velX + dx * stiffness * dt) * dampingPow;
      velY = (velY + dy * stiffness * dt) * dampingPow;
      ringX += velX * dt;
      ringY += velY * dt;

      if (Math.abs(velX) < 0.008 && Math.abs(dx) < 0.04) {
        velX = 0;
        ringX = mouseX;
      }
      if (Math.abs(velY) < 0.008 && Math.abs(dy) < 0.04) {
        velY = 0;
        ringY = mouseY;
      }

      // Scale targets for ring & dot
      const targetRingScale = isOverText
        ? 0.5
        : isPressed
          ? 0.82
          : isOverClickable
            ? 1.38
            : 1;
      const targetDotScale = isOverText ? 0.4 : isPressed ? 0.9 : 1;
      const scaleFactor = 1 - Math.pow(1 - 0.24, dt);

      ringScale += (targetRingScale - ringScale) * scaleFactor;
      dotScale += (targetDotScale - dotScale) * scaleFactor;

      // Visibility opacity
      const targetOpacity = !hasMoved || !isInside || isOverText ? 0 : 1;
      const opacityFactor = 1 - Math.pow(1 - 0.26, dt);
      opacity += (targetOpacity - opacity) * opacityFactor;

      applyDotTransform();
      dot.style.opacity = opacity.toFixed(3);

      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      ring.style.opacity = opacity.toFixed(3);

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('blur', handleBlur);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    finePointerMQ.addEventListener('change', handleMediaChange);
    reducedMotionMQ.addEventListener('change', handleMediaChange);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      root.classList.remove('dot-ring-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      finePointerMQ.removeEventListener('change', handleMediaChange);
      reducedMotionMQ.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return (
    <>
      {/* Outer Hollow Ring — Elastic Spring Follower */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="dot-ring-cursor pointer-events-none fixed left-0 top-0 z-[9998] h-[29px] w-[29px] rounded-full opacity-0 will-change-transform border-[1.75px] border-[#141413] dark:border-[#F3EFE9]"
      />
      {/* Inner Solid Dot — 1:1 Instant Pointer Tracker */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="dot-ring-cursor pointer-events-none fixed left-0 top-0 z-[9999] h-[7px] w-[7px] rounded-full opacity-0 will-change-transform bg-[#EC5228]"
      />
    </>
  );
}
