import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import type { ReactNode } from 'react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({
  children,
  delay = 0,
  className = '',
}: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function RevealBlock({
  children,
  delay = 0,
  yOffset = 28,
  className = '',
}: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface CountUpValueProps {
  rawValue: string;
}

export function CountUpValue({ rawValue }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplay(rawValue);
      return;
    }

    // Parse formats like "27,7K+", "470+", "4", "1"
    const match = rawValue.match(/^([\d,]+)(.*)$/);
    if (!match) {
      setDisplay(rawValue);
      return;
    }

    const numericPart = match[1];
    const suffix = match[2] ?? '';
    const hasComma = numericPart.includes(',');
    const target = parseFloat(numericPart.replace(',', '.'));
    if (Number.isNaN(target)) {
      setDisplay(rawValue);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;

      if (hasComma) {
        setDisplay(`${current.toFixed(1).replace('.', ',')}${suffix}`);
      } else {
        setDisplay(`${Math.round(current)}${suffix}`);
      }

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(rawValue);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, rawValue]);

  return <span ref={ref}>{display}</span>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#EFECE4] origin-left z-50 pointer-events-none mix-blend-difference"
    />
  );
}
