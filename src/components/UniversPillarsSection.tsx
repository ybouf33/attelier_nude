import { motion } from 'motion/react';
import { PILLAR_CARDS, STAT_METRICS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  CountUpValue,
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';

interface UniversPillarsSectionProps {
  onNavigate: (targetId: string) => void;
}

export function UniversPillarsSection({
  onNavigate,
}: UniversPillarsSectionProps) {
  return (
    <section
      id="quatre-univers"
      className="bg-[#9AA889] text-[#1A1E15] py-20 sm:py-24 px-6 sm:px-10 lg:px-16 border-t border-[#1A1E15]/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <RevealBlock yOffset={12}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65">
              ✦ POURQUOI NUDE ✦
            </p>
          </RevealBlock>
          <h2 className="mt-3 font-serif font-normal text-balance text-[clamp(2.1rem,4vw,3.25rem)] tracking-tight leading-tight">
            <MaskedLine>Une maison, quatre univers</MaskedLine>
          </h2>
        </div>

        {/* 4 Arched Pillar Cards with Staggered Reveal */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PILLAR_CARDS.map((card, index) => (
            <motion.a
              key={card.id}
              href={`#${card.targetId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(card.targetId);
              }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.09,
                ease: EDITORIAL_EASE,
              }}
              className="group relative aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden bg-[#1C2017] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C2017]"
            >
              <EditorialImage
                src={card.image}
                alt={card.alt}
                objectPosition={card.objectPosition}
                className="transition-transform duration-700 ease-out group-hover:scale-105"
                fallbackLabel={card.label}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A1E15]/85 via-[#1A1E15]/20 to-transparent"
              />
              <span className="absolute inset-x-4 bottom-6 text-center text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-[#F4F1EA] transition-transform duration-300 group-hover:-translate-y-1.5">
                {card.label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Full-Width 4-Column Tabular Metrics Strip with Count-Up */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="mt-14 sm:mt-16 h-px bg-[#1A1E15]/14 origin-left"
        />
        <div className="pt-10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STAT_METRICS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="space-y-1.5"
            >
              <p className="font-serif font-normal tabular-nums text-[clamp(2.25rem,4vw,3.5rem)] leading-none tracking-tight text-[#1A1E15]">
                <CountUpValue rawValue={stat.value} />
              </p>
              <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#1A1E15]/68">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
