import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';

interface WorkshopSectionProps {
  onNavigate: (targetId: string) => void;
}

export function WorkshopSection({ onNavigate }: WorkshopSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const posterY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [-12, 14]);
  const sealY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      ref={sectionRef}
      id="workshop"
      className="relative bg-[#1C2017] text-[#F4F1EA] py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Framed Editorial Poster + Scroll-Rotating Date Seal */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <motion.div
            style={{ y: posterY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-[380px] will-change-transform"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#2B3123] group">
              <EditorialImage
                src={IMAGES.ikebanaCompote}
                alt="Composition festive Christmas Ikebana de branches sculptées, pin et baies rouges"
                objectPosition="center 40%"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackLabel="Christmas Ikebana"
              />
              {/* Poster typography overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#1C2017]/35 via-transparent to-[#1C2017]/60 p-6 flex flex-col justify-between pointer-events-none"
              >
                <div className="flex items-start justify-between text-[9px] font-sans uppercase tracking-[0.16em] text-[#EFECE4]/90 leading-snug">
                  <div>
                    <p>WITH OUR</p>
                    <p>SPECIAL GUEST</p>
                    <p>YUNO</p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p>DECEMBER 14</p>
                    <p>18:00</p>
                    <p>ATELIER NUDE</p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/85">
                    CHRISTMAS IKEBANA
                  </p>
                  <p className="font-serif text-3xl sm:text-4xl tracking-tight text-[#EFECE4] leading-none mt-1">
                    WORKSHOP
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping Circular Date Badge with Scroll Rotation */}
            <motion.div
              style={{ rotate: sealRotate, y: sealY }}
              className="absolute -bottom-5 -right-4 sm:-right-6 w-24 h-24 rounded-full bg-[#EFECE4] text-[#1A1E15] flex flex-col items-center justify-center shadow-lg border border-[#1C2017]/15 will-change-transform"
            >
              <span className="font-serif text-2xl leading-none tabular-nums">
                14.12
              </span>
              <span className="mt-1 text-[9px] font-sans uppercase tracking-[0.2em] text-[#1A1E15]/75 tabular-nums">
                18H00
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Workshop Editorial Copy & Details */}
        <div className="lg:col-span-7 lg:pl-6">
          <RevealBlock yOffset={12}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#EFECE4]/65">
              ✦ WORKSHOP À VENIR ✦
            </p>
          </RevealBlock>

          <h2 className="mt-4 font-serif font-normal leading-[1.02] tracking-tight text-[clamp(2.5rem,5vw,4.25rem)] text-[#F4F1EA]">
            <MaskedLine>Christmas</MaskedLine>
            <MaskedLine delay={0.1}>
              <em className="italic font-normal">Ikebana</em>
            </MaskedLine>
          </h2>

          <RevealBlock delay={0.15} yOffset={20}>
            <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-[#EFECE4]/80 max-w-lg font-light">
              Un atelier festif autour de l&apos;ikebana, à Atelier Nude, avec
              l&apos;invitée spéciale Yuno. Places limitées, réservation
              préalable recommandée.
            </p>
          </RevealBlock>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className="mt-9 h-px bg-[#EFECE4]/15 max-w-md origin-left"
          />

          {/* 3-Column Clean Unboxed Metadata */}
          <RevealBlock
            delay={0.2}
            yOffset={18}
            className="pt-7 grid grid-cols-3 gap-6 max-w-md"
          >
            <div>
              <p className="text-[9px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/55">
                DATE
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl text-[#F4F1EA] tabular-nums">
                14 déc.
              </p>
            </div>
            <div>
              <p className="text-[9px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/55">
                HEURE
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl text-[#F4F1EA] tabular-nums">
                18h00
              </p>
            </div>
            <div>
              <p className="text-[9px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/55">
                INVITÉE
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl text-[#F4F1EA]">
                Yuno
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.26} yOffset={16} className="mt-9">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#EFECE4] text-[#1A1E15] text-[11px] font-sans font-medium uppercase tracking-[0.18em] hover:bg-white transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>RÉSERVER MA PLACE</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </RevealBlock>

          <RevealBlock delay={0.3} yOffset={12}>
            <p className="mt-6 text-[10px] font-sans uppercase tracking-[0.18em] text-[#EFECE4]/45">
              ÉDITION PRÉCÉDENTE · THE JAPANESE ART OF FLOWER, VILLA SAHRAI, 26
              SEPT.
            </p>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
