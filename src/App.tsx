/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ChezVousSection } from './components/ChezVousSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { OpeningCurtain } from './components/OpeningCurtain';
import { PortfolioSection } from './components/PortfolioSection';
import { TableSection } from './components/TableSection';
import { UniversIndexSection } from './components/UniversIndexSection';
import { UniversPillarsSection } from './components/UniversPillarsSection';
import { WorkshopSection } from './components/WorkshopSection';

export default function App() {
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleCurtainComplete = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReplayOpening = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHeroRevealed(false);
    setReplayKey((prev) => prev + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#9AA889] text-[#1A1E15] overflow-x-hidden">
        <ScrollProgressBar />

        <OpeningCurtain
          key={replayKey}
          replayKey={replayKey}
          onRevealStart={handleRevealStart}
          onComplete={handleCurtainComplete}
        />

        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection revealed={heroRevealed} onNavigate={handleNavigate} />
          <IntroSection />
          <UniversPillarsSection onNavigate={handleNavigate} />
          <UniversIndexSection onNavigate={handleNavigate} />
          <WorkshopSection onNavigate={handleNavigate} />
          <TableSection />
          <PortfolioSection />
          <ChezVousSection onNavigate={handleNavigate} />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onReplayOpening={handleReplayOpening}
        />
      </div>
    </MotionConfig>
  );
}
