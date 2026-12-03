import { RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { NudeEmblem } from './NudeEmblem';

interface FooterProps {
  onNavigate: (targetId: string) => void;
  onReplayOpening: () => void;
}

export function Footer({ onNavigate, onReplayOpening }: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-[#1C2017] text-[#EFECE4] pt-16 sm:pt-20 pb-10 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
          {/* Brand Column */}
          <RevealBlock className="lg:col-span-4 space-y-5" yOffset={18}>
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('accueil');
              }}
              aria-label="Retour en haut de page"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/60 rounded-full"
            >
              <NudeEmblem tone="light" size="md" />
            </a>
            <p className="text-[13px] leading-relaxed text-[#EFECE4]/68 max-w-xs">
              Nude creative house. Atelier floral contemporain, restaurant et
              réceptions sur mesure à Casablanca.
            </p>
          </RevealBlock>

          {/* Adresse */}
          <RevealBlock delay={0.08} className="lg:col-span-3 space-y-3" yOffset={18}>
            <h3 className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/50">
              ADRESSE
            </h3>
            <p className="text-[13px] leading-relaxed text-[#EFECE4]/88">
              9 Rue Aïn El Aouda
              <br />
              Casablanca 20000, Maroc
            </p>
          </RevealBlock>

          {/* Horaires */}
          <RevealBlock delay={0.14} className="lg:col-span-2 space-y-3" yOffset={18}>
            <h3 className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/50">
              HORAIRES
            </h3>
            <p className="text-[13px] leading-relaxed text-[#EFECE4]/88">
              Lun – Sam · 09h – 23h
              <br />
              <span className="text-[#EFECE4]/55">Fermé le dimanche</span>
            </p>
          </RevealBlock>

          {/* Contact */}
          <RevealBlock delay={0.2} className="lg:col-span-3 space-y-3" yOffset={18}>
            <h3 className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#EFECE4]/50">
              CONTACT
            </h3>
            <div className="text-[13px] leading-relaxed text-[#EFECE4]/88 space-y-1.5">
              <p>
                Réservations{' '}
                <a
                  href="tel:+212522278685"
                  className="tabular-nums underline decoration-[#EFECE4]/30 underline-offset-4 hover:decoration-[#EFECE4] transition-colors"
                >
                  +212 522 278 685
                </a>
              </p>
              <p>
                Fleurs{' '}
                <a
                  href="tel:+212772000240"
                  className="tabular-nums underline decoration-[#EFECE4]/30 underline-offset-4 hover:decoration-[#EFECE4] transition-colors"
                >
                  07 72 00 02 40
                </a>
              </p>
              <p className="text-[#EFECE4]/68 pt-1">
                <a
                  href="https://www.instagram.com/atelier_nude/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>{' '}
                ·{' '}
                <a
                  href="https://wa.me/212772000240"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </RevealBlock>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="h-px bg-[#EFECE4]/12 origin-left"
        />

        {/* Bottom Legal & Replay Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#EFECE4]/48">
          <p>© 2026 Atelier Nude · Casablanca · Tous droits réservés</p>
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 text-[#EFECE4]/65 hover:text-[#EFECE4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/50 rounded px-2 py-1"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Revoir l&apos;animation d&apos;ouverture</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
