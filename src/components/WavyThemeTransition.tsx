import { flushSync } from 'react-dom';

type DocumentWithVT = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/**
 * Generates a 20-sample diagonal wave polygon clip-path that sweeps smoothly
 * across the viewport from the top-right corner toward the bottom-left.
 */
function buildWavePolygon(progress: number, waveAmp = 5.5): string {
  // baseY sweeps from 6% (instant launch at 0ms) past 145% to clear diagonal corner
  const baseY = 6 + progress * 142;
  const samples = 20;
  const points: string[] = [];

  points.push('0% 0%');
  points.push('100% 0%');

  for (let i = samples; i >= 0; i--) {
    const t = i / samples; // 1 -> 0 (right to left)
    const x = t * 100;
    const diagonalSlope = (1 - t) * -28; // tilted diagonal leading edge
    const ripple =
      Math.sin(t * Math.PI * 3.2 + progress * Math.PI * 2.4) * waveAmp * (1 - progress * 0.45);
    const y = Math.min(130, Math.max(-15, baseY + diagonalSlope + ripple));
    points.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }

  return `polygon(${points.join(', ')})`;
}

/**
 * Zero-buffer wavy theme transition using View Transition API + flushSync.
 * Instantly flips the DOM class inside startViewTransition and animates
 * ::view-transition-new(root) via a 20-sample diagonal wave clip-path.
 */
export function runWavyThemeTransition(nextIsDark: boolean, applyTheme: (dark: boolean) => void) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = document as DocumentWithVT;

  if (!doc.startViewTransition || prefersReduced) {
    applyTheme(nextIsDark);
    return;
  }

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      applyTheme(nextIsDark);
    });
  });

  transition.ready
    .then(() => {
      const steps = 28;
      const keyframes: Keyframe[] = [];
      for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        keyframes.push({
          clipPath: buildWavePolygon(p, 5.2),
        });
      }

      document.documentElement.animate(keyframes, {
        duration: 1100,
        easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
        fill: 'forwards',
      });
    })
    .catch(() => {
      // Safe fallback if view transition is skipped by the browser
    });
}
