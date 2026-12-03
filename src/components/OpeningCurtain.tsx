import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface OpeningCurtainProps {
  replayKey: number;
  onRevealStart: () => void;
  onComplete: () => void;
}

type CurtainPhase = 'emblem' | 'fade-emblem' | 'split' | 'done';

export function OpeningCurtain({
  replayKey,
  onRevealStart,
  onComplete,
}: OpeningCurtainProps) {
  const [phase, setPhase] = useState<CurtainPhase>('emblem');
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('done');
      onRevealStart();
      onComplete();
      return;
    }

    setPhase('emblem');
    setCounter(0);

    // Smooth 00 -> 100 editorial counter over 880ms
    const start = performance.now();
    const duration = 880;
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounter(Math.round(eased * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const fadeTimer = window.setTimeout(() => {
      setPhase('fade-emblem');
    }, 950);

    const splitTimer = window.setTimeout(() => {
      setPhase('split');
      onRevealStart();
    }, 1180);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2250);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [replayKey, onRevealStart, onComplete]);

  if (phase === 'done') {
    return null;
  }

  const isSplitting = phase === 'split';
  const showEmblem = phase === 'emblem';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 overflow-hidden pointer-events-auto"
    >
      {/* Secondary sage reveal layer trailing behind curtains for layered depth */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '-100%' : '0%' }}
        transition={{ duration: 1.05, delay: 0.04, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 left-0 w-1/2 h-full bg-[#9AA889]/35"
      />
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '100%' : '0%' }}
        transition={{ duration: 1.05, delay: 0.04, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#9AA889]/35"
      />

      {/* Primary deep olive-charcoal split curtains */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '-100%' : '0%' }}
        transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 left-0 w-1/2 h-full bg-[#1C2017] will-change-transform"
      />
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '100%' : '0%' }}
        transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#1C2017] will-change-transform"
      />

      {/* Fine vertical center seam visible prior to split */}
      <motion.div
        animate={{ opacity: isSplitting ? 0 : 1, scaleY: showEmblem ? 1 : 0.4 }}
        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-[#EFECE4]/14"
      />

      {/* Centered Emblem Reveal Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={
          showEmblem
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 1.03, y: -14 }
        }
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 pointer-events-none"
      >
        <div className="flex items-center gap-6 sm:gap-10">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: showEmblem ? 1 : 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="hidden sm:block h-px w-16 md:w-24 bg-[#EFECE4]/35 origin-right"
          />

          {/* Self-drawing SVG Oval Emblem */}
          <div className="relative inline-flex items-center justify-center w-44 h-24 text-[#EFECE4]">
            <svg
              viewBox="0 0 160 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full"
            >
              <motion.ellipse
                cx="80"
                cy="45"
                rx="76"
                ry="41"
                stroke="#EFECE4"
                strokeWidth="1.2"
                strokeOpacity="0.88"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              />
              <motion.ellipse
                cx="80"
                cy="45"
                rx="71"
                ry="36"
                stroke="#EFECE4"
                strokeWidth="0.6"
                strokeOpacity="0.45"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
              className="relative z-10 flex flex-col items-center justify-center leading-none text-center"
            >
              <span className="font-serif font-medium uppercase text-[1.75rem] tracking-[0.22em]">
                NUDE
              </span>
              <span className="mt-1 font-sans uppercase opacity-80 whitespace-nowrap text-[9px] tracking-[0.26em]">
                — THE EXPERIENCE —
              </span>
            </motion.div>
          </div>

          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: showEmblem ? 1 : 0 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="hidden sm:block h-px w-16 md:w-24 bg-[#EFECE4]/35 origin-left"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
          className="mt-5 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.28em] text-[#EFECE4]/70 text-center"
        >
          NUDE CREATIVE HOUSE · CASABLANCA
        </motion.p>

        {/* Fine progress bar + tabular counter */}
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <div className="w-32 h-px bg-[#EFECE4]/15 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.88, ease: EDITORIAL_EASE }}
              className="h-full bg-[#EFECE4]/85 origin-left"
            />
          </div>
          <span className="font-serif text-xs tracking-[0.2em] text-[#EFECE4]/55 tabular-nums">
            {String(counter).padStart(2, '0')}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
