import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';
import { NudeEmblem } from './NudeEmblem';

interface ChezVousSectionProps {
  onNavigate: (targetId: string) => void;
}

export function ChezVousSection({ onNavigate }: ChezVousSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Opposing parallax drift between back platter arch and front uniform arch
  const backArchY = useTransform(scrollYProgress, [0, 1], [18, -22]);
  const frontArchY = useTransform(scrollYProgress, [0, 1], [42, -36]);

  return (
    <section
      ref={sectionRef}
      id="chez-vous"
      className="relative bg-[#9AA889] text-[#1A1E15] py-20 sm:py-28 px-6 sm:px-10 lg:px-16 border-t border-[#1A1E15]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left: Dual Overlapping Arched Catering Composition with Parallax */}
        <div className="lg:col-span-6 flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[440px] pb-10 pr-8 sm:pr-14">
            {/* Back-left tall arch: Vintage Silver Catering Platter */}
            <motion.div
              style={{ y: backArchY }}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="w-[74%] aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden bg-[#1C2017] border border-[#EFECE4]/35 will-change-transform"
            >
              <EditorialImage
                src={IMAGES.silverCatering}
                alt="Plateau d'argenterie gastronomique préparé par Atelier Nude Chez Vous"
                objectPosition="center center"
                className="hover:scale-105 transition-transform duration-700 ease-out"
                fallbackLabel="Nude Chez Vous"
              />
            </motion.div>

            {/* Front-right offset arch: Atelier Uniform Signature Card */}
            <motion.div
              style={{ y: frontArchY }}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.14, ease: EDITORIAL_EASE }}
              className="absolute right-0 bottom-0 w-[56%] aspect-[3/4] rounded-t-[999px] rounded-b-xl overflow-hidden bg-[#1C2017] border-4 border-[#9AA889] shadow-xl flex flex-col items-center justify-center p-6 text-center text-[#EFECE4] will-change-transform"
            >
              <NudeEmblem tone="light" size="md" />
              <div className="mt-5 space-y-1">
                <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-[#EFECE4]/70">
                  TRAITEUR &amp; RÉCEPTIONS
                </p>
                <p className="font-serif italic text-lg text-[#EFECE4]/90">
                  L&apos;expérience à domicile
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right: Catering Editorial Copy */}
        <div className="lg:col-span-6 lg:pl-4">
          <RevealBlock yOffset={12}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65">
              ✦ NUDE CHEZ VOUS ✦
            </p>
          </RevealBlock>

          <h2 className="mt-4 font-serif font-normal text-balance leading-[1.04] tracking-tight text-[clamp(2.4rem,4.8vw,3.9rem)] text-[#1A1E15]">
            <MaskedLine>From our kitchen</MaskedLine>
            <MaskedLine delay={0.1}>
              <em className="italic font-normal">to your table.</em>
            </MaskedLine>
          </h2>

          <RevealBlock delay={0.15} yOffset={20}>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-[#1A1E15]/80 max-w-md">
              Atelier Nude vient à vous pour vos dîners privés, lancements et
              réceptions sur mesure. Service complet de table, cuisine de saison
              et art floral à Casablanca.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.24} yOffset={16} className="mt-8">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#1C2017] text-[#EFECE4] text-[11px] font-sans font-medium uppercase tracking-[0.18em] hover:bg-[#2B3123] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C2017]"
            >
              <span>ORGANISER UNE RÉCEPTION</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
