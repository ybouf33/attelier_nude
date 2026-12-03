import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/atelierData';
import { NudeEmblem } from './NudeEmblem';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen]);

  const handleLinkClick = (targetId: string) => {
    setDrawerOpen(false);
    onNavigate(targetId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#1C2017]/92 backdrop-blur-md border-b border-[#EFECE4]/12'
            : 'bg-gradient-to-b from-[#1C2017]/60 to-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('accueil');
            }}
            aria-label="Atelier Nude — Retour à l'accueil"
            className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/60 rounded-full"
          >
            <NudeEmblem tone="light" size="sm" />
          </a>

          {/* Zone 2: Single-line editorial nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.targetId}
                href={`#${item.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.targetId);
                }}
                className="text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-[#EFECE4]/90 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#EFECE4] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/60"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single menu drawer trigger */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              aria-expanded={drawerOpen}
              className="w-10 h-10 inline-flex items-center justify-center text-[#EFECE4] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/60 rounded-full"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          drawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[#1C2017]/70 backdrop-blur-xs"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu Atelier Nude"
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#1C2017] text-[#F4F1EA] border-l border-[#EFECE4]/12 px-8 py-8 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <NudeEmblem tone="light" size="sm" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 inline-flex items-center justify-center text-[#EFECE4]/80 hover:text-white transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFECE4]/60"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#EFECE4]/12 my-auto">
            {NAV_LINKS.map((item) => (
              <a
                key={item.targetId}
                href={`#${item.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.targetId);
                }}
                className="py-4 font-serif text-2xl tracking-wide text-[#F4F1EA] hover:text-[#9AA889] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-base opacity-70">
                  →
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="py-4 font-serif text-2xl tracking-wide text-[#F4F1EA] hover:text-[#9AA889] transition-colors flex items-center justify-between"
            >
              <span>CONTACT &amp; ADRESSE</span>
              <span aria-hidden="true" className="text-base opacity-70">
                →
              </span>
            </a>
          </nav>

          <div className="pt-6 border-t border-[#EFECE4]/12 text-xs text-[#EFECE4]/70 space-y-1.5">
            <p className="uppercase tracking-[0.2em] text-[#EFECE4]/90">
              Casablanca
            </p>
            <p>9 Rue Aïn El Aouda, Casablanca 20000</p>
            <p className="tabular-nums">+212 522 278 685 · Fermé le dimanche</p>
          </div>
        </aside>
      </div>
    </>
  );
}
