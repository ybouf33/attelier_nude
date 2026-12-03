import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import {
  EDITORIAL_EASE,
  MaskedLine,
  RevealBlock,
} from './MotionPrimitives';

export function IntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const archY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const innerImageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1]);

  return (
    <section
      ref={sectionRef}
      id="maison"
      className="relative bg-[#9AA889] text-[#1A1E15] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Kicker & Editorial Display Headline */}
        <div className="text-center max-w-3xl mx-auto">
          <RevealBlock yOffset={14}>
            <p className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.26em] text-[#1A1E15]/65">
              ✦ ATELIER NUDE ✦
            </p>
          </RevealBlock>

          <h2 className="mt-4 font-serif font-normal text-balance leading-[1.08] text-[clamp(2.25rem,4.5vw,3.75rem)] tracking-tight">
            <MaskedLine>Un atelier floral et une table,</MaskedLine>
            <MaskedLine delay={0.1}>
              <em className="italic font-normal">au cœur de Casablanca.</em>
            </MaskedLine>
          </h2>
        </div>

        {/* Asymmetric 2-Column Split */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Prose + 2 Sub-Columns */}
          <div className="lg:col-span-6 space-y-10">
            <RevealBlock delay={0.1} yOffset={22}>
              <p className="text-[15px] sm:text-base leading-[1.75] text-[#1A1E15]/82 max-w-lg">
                Nude réunit un atelier floral contemporain et un restaurant sous
                un même toit. Des bouquets du quotidien aux décors de mariage,
                chaque création partage la même signature, sobre et naturelle.
              </p>
            </RevealBlock>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
              className="h-px bg-[#1A1E15]/14 origin-left"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <RevealBlock delay={0.16} yOffset={20}>
                <h3 className="font-serif text-2xl font-normal text-[#1A1E15]">
                  Atelier floral
                </h3>
                <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-[#1A1E15]/75">
                  Bouquets et compositions sur mesure, à commander chaque jour
                  sur WhatsApp.
                </p>
              </RevealBlock>
              <RevealBlock delay={0.24} yOffset={20}>
                <h3 className="font-serif text-2xl font-normal text-[#1A1E15]">
                  Restaurant
                </h3>
                <p className="mt-2.5 text-[13px] sm:text-sm leading-relaxed text-[#1A1E15]/75">
                  Petit-déjeuner, brunch et déjeuner de saison. Fermé le
                  dimanche.
                </p>
              </RevealBlock>
            </div>
          </div>

          {/* Right Arched Portrait Image with Scroll Parallax & Reveal */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              style={{ y: archY }}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-[390px] p-3.5 rounded-t-[999px] rounded-b-2xl bg-[#A8B698]/60 border border-[#EFECE4]/35 will-change-transform"
            >
              <div className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-xl overflow-hidden bg-[#1C2017]">
                <motion.div
                  style={{ scale: innerImageScale }}
                  className="w-full h-full will-change-transform"
                >
                  <EditorialImage
                    src={IMAGES.heroWinter}
                    alt="Bouquet hivernal de sapin et baies écarlates dans un manteau crème à l'Atelier Nude"
                    objectPosition="56% 38%"
                    className="hover:scale-105 transition-transform duration-700 ease-out"
                    fallbackLabel="Atelier Floral"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
