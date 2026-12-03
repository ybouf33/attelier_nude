import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { UNIVERS_ROWS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

interface UniversIndexSectionProps {
  onNavigate: (targetId: string) => void;
}

export function UniversIndexSection({ onNavigate }: UniversIndexSectionProps) {
  return (
    <section
      id="univers"
      className="bg-[#9AA889] text-[#1A1E15] py-16 sm:py-24 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <RevealBlock yOffset={12}>
          <p className="text-center text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65 mb-10 sm:mb-12">
            ✦ NOS UNIVERS ✦
          </p>
        </RevealBlock>

        <div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="h-px bg-[#1A1E15]/16 origin-left"
          />

          {UNIVERS_ROWS.map((row, index) => (
            <div key={row.id}>
              <motion.a
                href={`#${row.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(row.targetId);
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative overflow-hidden flex items-center justify-between gap-6 py-8 sm:py-11 px-5 sm:px-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]"
              >
                {/* Hover Full-Bleed Photographic Strip Reveal matching screenshot */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div className="w-full h-full scale-105 group-hover:scale-100 group-focus-visible:scale-100 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform">
                    <EditorialImage
                      src={row.image}
                      alt={row.alt}
                      objectPosition={row.objectPosition}
                      fallbackLabel={row.label}
                    />
                  </div>
                  {/* Dark moody contrast scrim */}
                  <div className="absolute inset-0 bg-[#1C2017]/65" />
                  {/* Top & bottom fine warm border highlight */}
                  <div className="absolute inset-x-0 top-0 h-px bg-[#EFECE4]/35" />
                  <div className="absolute inset-x-0 bottom-0 h-px bg-[#EFECE4]/35" />
                </div>

                {/* Foreground Typography & Arrows */}
                <div className="relative z-10 flex items-center gap-5 sm:gap-8 min-w-0">
                  <span
                    aria-hidden="true"
                    className="text-xs text-[#1A1E15]/55 group-hover:text-[#EFECE4] group-focus-visible:text-[#EFECE4] group-hover:rotate-45 transition-all duration-300 shrink-0"
                  >
                    ✦
                  </span>
                  <span className="font-serif font-normal uppercase tracking-[0.04em] text-[clamp(1.65rem,3.6vw,3rem)] leading-none text-[#1A1E15] group-hover:text-[#F4F1EA] group-focus-visible:text-[#F4F1EA] truncate transition-all duration-300 group-hover:translate-x-2">
                    {row.label}
                  </span>
                </div>

                <ArrowRight
                  aria-hidden="true"
                  className="relative z-10 w-5 h-5 text-[#1A1E15]/65 group-hover:text-[#F4F1EA] group-focus-visible:text-[#F4F1EA] group-hover:translate-x-2 transition-all duration-300 shrink-0"
                  strokeWidth={1.35}
                />
              </motion.a>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.75,
                  delay: 0.08 + index * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                className="h-px bg-[#1A1E15]/16 origin-left"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
