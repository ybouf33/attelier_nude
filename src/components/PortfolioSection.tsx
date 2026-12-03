import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Alternating scroll parallax drift between odd and even columns
  const oddColumnY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const evenColumnY = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  return (
    <section
      ref={sectionRef}
      id="realisations"
      className="relative bg-[#9AA889] text-[#1A1E15] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-[#1A1E15]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <RevealBlock yOffset={12}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65">
              ✦ PORTFOLIO ✦
            </p>
          </RevealBlock>
          <h2 className="mt-3 font-serif font-normal text-balance text-[clamp(2.25rem,4.5vw,3.5rem)] tracking-tight leading-tight">
            <MaskedLine>
              Nos <em className="italic font-normal">réalisations</em>
            </MaskedLine>
          </h2>
        </div>

        {/* 4 Portrait Realisations with Alternating Parallax */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <motion.figure
              key={item.id}
              style={{ y: index % 2 === 0 ? oddColumnY : evenColumnY }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.09,
                ease: EDITORIAL_EASE,
              }}
              className="group will-change-transform"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#1C2017]">
                <EditorialImage
                  src={item.image}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                    item.scaleClass ?? ''
                  }`}
                  fallbackLabel={item.title}
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs text-[#1A1E15]/78">
                <span className="font-serif text-base text-[#1A1E15]">
                  {item.title}
                </span>
                <span className="text-[10px] font-sans uppercase tracking-[0.14em] text-[#1A1E15]/60 truncate">
                  {item.subtitle}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <RevealBlock delay={0.15} yOffset={12}>
          <p className="mt-12 text-center text-[11px] font-sans tracking-[0.04em] text-[#1A1E15]/62">
            Sélection de décors floraux, mariages architecturaux et réceptions
            privées signés Atelier Nude.
          </p>
        </RevealBlock>
      </div>
    </section>
  );
}
