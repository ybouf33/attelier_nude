import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MENU_COURSES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';

export function TableSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll rotation of outer plate rings
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="table"
      className="relative bg-[#9AA889] text-[#1A1E15] py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <RevealBlock yOffset={12}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65">
              ✦ LA TABLE ✦
            </p>
          </RevealBlock>
          <h2 className="mt-3 font-serif font-normal text-balance text-[clamp(2.25rem,4.5vw,3.5rem)] tracking-tight leading-tight">
            <MaskedLine>
              À la table de <em className="italic font-normal">Nude</em>
            </MaskedLine>
          </h2>
        </div>

        {/* 3 Concentric Circular Dish Showcases */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
          {MENU_COURSES.map((course, index) => {
            const isHovered = hoveredId === course.id;
            return (
              <motion.article
                key={course.id}
                onMouseEnter={() => setHoveredId(course.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 p-3 rounded-full border border-[#EFECE4]/45 bg-[#A8B698]/35 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  {/* Outer scroll-reactive accent arc */}
                  <motion.span
                    aria-hidden="true"
                    style={{ rotate: ringRotate }}
                    animate={
                      isHovered
                        ? { scale: 1.04, opacity: 0.9 }
                        : { scale: 1, opacity: 0.65 }
                    }
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#EFECE4]/40 will-change-transform"
                  />
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#1C2017]">
                    <motion.div
                      animate={
                        isHovered
                          ? { rotate: 360, scale: 1.08 }
                          : { rotate: 0, scale: 1 }
                      }
                      transition={
                        isHovered
                          ? {
                              rotate: {
                                duration: 12,
                                ease: 'linear',
                                repeat: Infinity,
                              },
                              scale: {
                                duration: 0.5,
                                ease: EDITORIAL_EASE,
                              },
                            }
                          : {
                              duration: 0.65,
                              ease: EDITORIAL_EASE,
                            }
                      }
                      className="w-full h-full will-change-transform"
                    >
                      <EditorialImage
                        src={course.image}
                        alt={course.alt}
                        className={course.imageClassName ?? ''}
                        fallbackLabel={course.title}
                      />
                    </motion.div>
                  </div>
                </div>

                <h3 className="mt-7 text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#1A1E15]">
                  {course.title}
                </h3>

                <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-[#1A1E15]/78 max-w-[260px]">
                  {course.description}
                </p>

                <p className="mt-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#1A1E15]/60 tabular-nums">
                  {course.priceLabel}
                </p>
              </motion.article>
            );
          })}
        </div>

        <RevealBlock delay={0.15} yOffset={12}>
          <p className="mt-14 text-center text-[11px] font-sans tracking-[0.06em] text-[#1A1E15]/62">
            Cuisine de saison servie du lundi au samedi · Fermé le dimanche
          </p>
        </RevealBlock>
      </div>
    </section>
  );
}
