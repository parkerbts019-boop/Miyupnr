import { useEffect, useState } from 'react';

/* <!-- ANIMATION NOËL - À DÉSACTIVER APRÈS LE 27 DÉC --> */

interface SnowflakeSpec {
  id: number;
  left: string;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  isGold: boolean;
  mobileVisible: boolean;
}

// Max 15 flocons sur desktop, max 8 sur mobile — légers (or & blanc), lents, non bloquants
const SNOWFLAKES: SnowflakeSpec[] = [
  { id: 1, left: '6%', sizePx: 5, durationSec: 17, delaySec: -2, opacity: 0.65, isGold: true, mobileVisible: true },
  { id: 2, left: '16%', sizePx: 4, durationSec: 21, delaySec: -9, opacity: 0.5, isGold: false, mobileVisible: true },
  { id: 3, left: '28%', sizePx: 5, durationSec: 19, delaySec: -5, opacity: 0.6, isGold: true, mobileVisible: true },
  { id: 4, left: '41%', sizePx: 3, durationSec: 23, delaySec: -14, opacity: 0.45, isGold: false, mobileVisible: true },
  { id: 5, left: '54%', sizePx: 5, durationSec: 18, delaySec: -7, opacity: 0.65, isGold: true, mobileVisible: true },
  { id: 6, left: '68%', sizePx: 4, durationSec: 22, delaySec: -11, opacity: 0.5, isGold: false, mobileVisible: true },
  { id: 7, left: '81%', sizePx: 5, durationSec: 20, delaySec: -3, opacity: 0.62, isGold: true, mobileVisible: true },
  { id: 8, left: '92%', sizePx: 4, durationSec: 19, delaySec: -16, opacity: 0.48, isGold: false, mobileVisible: true },
  // Flocons 9 à 15 : uniquement sur desktop (sm+)
  { id: 9, left: '11%', sizePx: 4, durationSec: 24, delaySec: -6, opacity: 0.52, isGold: false, mobileVisible: false },
  { id: 10, left: '22%', sizePx: 5, durationSec: 20, delaySec: -12, opacity: 0.6, isGold: true, mobileVisible: false },
  { id: 11, left: '35%', sizePx: 4, durationSec: 22, delaySec: -4, opacity: 0.45, isGold: false, mobileVisible: false },
  { id: 12, left: '48%', sizePx: 4, durationSec: 25, delaySec: -15, opacity: 0.55, isGold: true, mobileVisible: false },
  { id: 13, left: '61%', sizePx: 5, durationSec: 19, delaySec: -8, opacity: 0.6, isGold: true, mobileVisible: false },
  { id: 14, left: '74%', sizePx: 3, durationSec: 23, delaySec: -10, opacity: 0.42, isGold: false, mobileVisible: false },
  { id: 15, left: '87%', sizePx: 5, durationSec: 21, delaySec: -13, opacity: 0.58, isGold: true, mobileVisible: false },
];

export function isChristmasSeasonActive(now = new Date()): boolean {
  // Désactivation automatique après le 27 décembre 2026 à 23:59:59
  const cutoff = new Date(2026, 11, 27, 23, 59, 59);
  return now.getTime() <= cutoff.getTime();
}

export function ChristmasSnow() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isChristmasSeasonActive()) {
      setEnabled(false);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const isLowEndDevice =
      (typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 2) ||
      Boolean(nav.connection?.saveData);

    setEnabled(!isLowEndDevice);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`miyu-snow-flake absolute top-0 rounded-full ${
            flake.mobileVisible ? 'block' : 'hidden sm:block'
          } ${flake.isGold ? 'bg-[#D4AF37]' : 'bg-[#F7F4EC]'}`}
          style={{
            left: flake.left,
            width: `${flake.sizePx}px`,
            height: `${flake.sizePx}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.durationSec}s`,
            animationDelay: `${flake.delaySec}s`,
          }}
        />
      ))}
    </div>
  );
}

export default ChristmasSnow;

