import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import { HERO_SLIDES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeroSectionProps {
  revealed: boolean;
  onNavigate: (targetId: string) => void;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSection({ revealed, onNavigate }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth scroll-driven parallax & subtle fade as user scrolls down
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const currentSlide = HERO_SLIDES[activeIndex];

  // Auto-looping hero slides once opening curtain reveals hero
  useEffect(() => {
    if (!revealed) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [revealed, activeIndex]);

  const handlePrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative w-full min-h-[720px] h-[98vh] max-h-[1060px] bg-[#1C2017] overflow-hidden flex items-center justify-center"
    >
      {/* Background Slides with curtain-reveal scale settle + continuous Ken Burns zoom + scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={false}
          animate={{ scale: revealed ? 1 : 1.12 }}
          transition={{ duration: 1.35, ease: EDITORIAL_EASE }}
          className="w-full h-full"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={`${slide.id}-${isActive ? 'active' : 'idle'}`}
                initial={{ scale: 1 }}
                animate={
                  revealed && isActive
                    ? { scale: [1, 1.12, 1] }
                    : { scale: 1 }
                }
                transition={
                  revealed && isActive
                    ? {
                        duration: 14,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }
                    : { duration: 0.6 }
                }
                className={`absolute inset-0 transition-opacity duration-1000 ease-out will-change-transform ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <EditorialImage
                  src={slide.image}
                  alt={slide.alt}
                  objectPosition={slide.objectPosition}
                  fallbackLabel="Atelier Nude"
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Measured scrim for crisp 4.5:1+ white text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1C2017]/48 bg-gradient-to-b from-[#1C2017]/55 via-[#1C2017]/32 to-[#1C2017]/74"
        />
      </motion.div>

      {/* Left Vertical Rail (Socials & Prev Arrow) */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
        transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
        className="hidden md:flex flex-col items-center justify-center gap-6 absolute left-6 lg:left-10 inset-y-0 z-20 text-[#EFECE4]/75"
      >
        <span className="w-px h-14 bg-[#EFECE4]/25" aria-hidden="true" />
        <span className="text-[10px] font-sans uppercase tracking-[0.26em] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
          IG · WA · FB
        </span>
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Image précédente"
          className="w-9 h-9 rounded-full border border-[#EFECE4]/40 hover:border-[#EFECE4] hover:bg-[#EFECE4]/12 inline-flex items-center justify-center text-[#EFECE4] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.4} />
        </button>
        <span className="w-px h-14 bg-[#EFECE4]/25" aria-hidden="true" />
      </motion.div>

      {/* Right Vertical Rail (Phone & Next Arrow) */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
        transition={{ duration: 0.75, delay: 0.25, ease: EDITORIAL_EASE }}
        className="hidden md:flex flex-col items-center justify-center gap-6 absolute right-6 lg:right-10 inset-y-0 z-20 text-[#EFECE4]/75"
      >
        <span className="w-px h-14 bg-[#EFECE4]/25" aria-hidden="true" />
        <button
          type="button"
          onClick={handleNext}
          aria-label="Image suivante"
          className="w-9 h-9 rounded-full border border-[#EFECE4]/40 hover:border-[#EFECE4] hover:bg-[#EFECE4]/12 inline-flex items-center justify-center text-[#EFECE4] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={1.4} />
        </button>
        <a
          href="tel:+212522278685"
          className="text-[10px] font-sans tabular-nums tracking-[0.24em] [writing-mode:vertical-rl] whitespace-nowrap hover:text-white transition-colors"
        >
          +212 522 278 685
        </a>
        <span className="w-px h-14 bg-[#EFECE4]/25" aria-hidden="true" />
      </motion.div>

      {/* Center Hero Typographic Stack with looping slide transitions */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 max-w-3xl mx-auto px-6 sm:px-10 text-center text-[#F4F1EA] pb-20 sm:pb-24"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={
                  revealed
                    ? { y: '0%', opacity: 1 }
                    : { y: '100%', opacity: 0 }
                }
                transition={{ duration: 0.7, delay: 0.04, ease: EDITORIAL_EASE }}
                className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.28em] text-[#EFECE4]/88"
              >
                {currentSlide.kicker}
              </motion.p>
            </div>

            <div className="overflow-hidden mt-4">
              <motion.h1
                initial={{ y: '105%', opacity: 0 }}
                animate={
                  revealed
                    ? { y: '0%', opacity: 1 }
                    : { y: '105%', opacity: 0 }
                }
                transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
                className="font-serif font-normal tracking-tight text-balance leading-[1.02] text-[clamp(3rem,6.4vw,5.4rem)]"
              >
                {currentSlide.titlePrefix}{' '}
                <em className="italic font-normal">
                  {currentSlide.titleItalic}
                </em>
              </motion.h1>
            </div>

            <div className="overflow-hidden mt-5">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={
                  revealed
                    ? { y: '0%', opacity: 1 }
                    : { y: '100%', opacity: 0 }
                }
                transition={{ duration: 0.75, delay: 0.22, ease: EDITORIAL_EASE }}
                className="max-w-xl mx-auto text-sm sm:text-[15px] leading-relaxed text-[#EFECE4]/88 font-light"
              >
                {currentSlide.subtitle}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="px-7 py-3 rounded-full bg-[#EFECE4] text-[#1A1E15] text-[11px] font-sans font-medium uppercase tracking-[0.18em] hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            DEMANDER UN DEVIS
          </a>

          <a
            href="#table"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('table');
            }}
            className="px-7 py-3 rounded-full border border-[#EFECE4]/55 text-[#EFECE4] text-[11px] font-sans font-medium uppercase tracking-[0.18em] hover:bg-[#EFECE4]/12 hover:border-[#EFECE4] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]"
          >
            RÉSERVER UNE TABLE
          </a>
        </motion.div>

        {/* Subtle Slide Indicators & Mobile Controls */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Image précédente"
            className="md:hidden w-9 h-9 rounded-full border border-[#EFECE4]/40 inline-flex items-center justify-center text-[#EFECE4]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Diapositives">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Diapositive ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-[#EFECE4]'
                    : 'w-2 bg-[#EFECE4]/35 hover:bg-[#EFECE4]/65'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Image suivante"
            className="md:hidden w-9 h-9 rounded-full border border-[#EFECE4]/40 inline-flex items-center justify-center text-[#EFECE4]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Bottom Convex Sage Curve & Centered "DÉCOUVREZ L'EXPÉRIENCE" Scroll Capsule (leshalles.ma signature) */}
      <div className="absolute bottom-0 inset-x-0 z-30 pointer-events-none">
        {/* Centered Capsule + Orbiting Text Badge sitting on the curve apex */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.85, delay: 0.45, ease: EDITORIAL_EASE }}
          className="relative flex justify-center -mb-14 sm:-mb-16 z-20"
        >
          <button
            type="button"
            onClick={() => onNavigate('maison')}
            aria-label="Découvrez l'expérience Atelier Nude"
            className="group pointer-events-auto relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]"
          >
            {/* Circular SVG Text Ring ("DÉCOUVREZ L'EXPÉRIENCE ◆") */}
            <svg
              viewBox="0 0 140 140"
              className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:rotate-45"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hero-discover-top"
                  d="M 21,70 A 49,49 0 1,1 119,70"
                />
                <path
                  id="hero-discover-bottom"
                  d="M 19,70 A 51,51 0 1,0 121,70"
                />
              </defs>

              <text
                fill="#EFECE4"
                fontSize="8.2"
                fontWeight="500"
                letterSpacing="2.2"
                className="font-sans uppercase"
              >
                <textPath
                  href="#hero-discover-top"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  DÉCOUVREZ L&apos;EXPÉRIENCE
                </textPath>
              </text>

              <text
                fill="#EFECE4"
                fontSize="8.2"
                fontWeight="500"
                letterSpacing="2.2"
                className="font-sans uppercase"
              >
                <textPath
                  href="#hero-discover-bottom"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  DÉCOUVREZ L&apos;EXPÉRIENCE
                </textPath>
              </text>

              {/* Left & Right Accent Diamonds */}
              <polygon points="16,70 19,66.5 22,70 19,73.5" fill="#EFECE4" />
              <polygon
                points="118,70 121,66.5 124,70 121,73.5"
                fill="#EFECE4"
              />
            </svg>

            {/* Vertical Rounded Capsule with Downward Arrow */}
            <span className="relative w-12 h-[70px] sm:w-[52px] sm:h-[76px] rounded-full bg-[#879675] border border-[#EFECE4]/70 shadow-md flex items-center justify-center transition-colors duration-300 group-hover:bg-[#7A8969]">
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <ArrowDown
                  className="w-4 h-4 text-[#EFECE4]"
                  strokeWidth={1.35}
                />
              </motion.span>
            </span>
          </button>
        </motion.div>

        {/* Full-Width Convex Curve Seamless Transition into #9AA889 Intro Section */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-16 sm:h-24 lg:h-28 text-[#9AA889]"
        >
          <path
            d="M0,118 Q720,-24 1440,118 L1440,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
