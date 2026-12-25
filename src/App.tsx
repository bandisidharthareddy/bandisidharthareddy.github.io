import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/profile';
import { kineticAudio } from './lib/kineticAudio';
import { SvgFilters } from './components/SvgFilters';
import { FilmGrainCanvas } from './components/FilmGrainCanvas';
import { AmbientWorld } from './components/AmbientWorld';
import { MorphingDeckSigil } from './components/MorphingDeckSigil';
import { KineticCursor } from './components/KineticCursor';
import { KineticCardThrow } from './components/KineticCardThrow';
import { ClickShockwave } from './components/ClickShockwave';
import { ScrollVelocityEdge } from './components/ScrollVelocityEdge';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroToManifestoMorph } from './components/HeroToManifestoMorph';
import { ProjectDeck } from './components/ProjectDeck';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { DarkRoom } from './components/DarkRoom';
import { ExperienceAndNotes } from './components/ExperienceAndNotes';
import { FinaleMorphStage } from './components/FinaleMorphStage';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState(false);

  // Lenis synced cleanly with GSAP ticker + ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;

    const onScroll = () => {
      velocityRef.current = lenis.velocity;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      ScrollTrigger.update();
    };
    lenis.on('scroll', onScroll);

    const tick = (t: number) => {
      lenis.raf(t * 1000);
      if (Math.abs(lenis.velocity) < 0.02) velocityRef.current *= 0.85;
      else velocityRef.current = lenis.velocity;
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    void document.fonts?.ready.then(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh(true);
    });

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!preloaderDone) return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh(true);
    });
    return () => cancelAnimationFrame(id);
  }, [preloaderDone]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (!preloaderDone || selectedProject) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [preloaderDone, selectedProject]);

  const handleSelectProject = useCallback(
    (project: ProjectItem, sourceEl?: HTMLElement | null) => {
      const targetEl =
        sourceEl ||
        (document.querySelector(`[data-flip-card-id="card-${project.id}"]`) as HTMLElement | null);
      setOriginRect(targetEl ? targetEl.getBoundingClientRect() : null);
      setSelectedProject(project);
    },
    [],
  );

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      kineticAudio.setEnabled(next);
      return next;
    });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      if (id === 'about') {
        const heroTrigger = ScrollTrigger.getById('hero-morph');
        const y = heroTrigger
          ? heroTrigger.start + (heroTrigger.end - heroTrigger.start) * 0.9
          : window.innerHeight * 3.85;
        lenisRef.current.scrollTo(y, { duration: 1.3 });
        return;
      }
      if (id === 'contact') {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        lenisRef.current.scrollTo(maxY, { duration: 1.3 });
        return;
      }
      lenisRef.current.scrollTo(target, { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08060A] text-[#F2EFE9]">
        <AmbientWorld velocityRef={velocityRef} scrollProgressRef={scrollProgressRef} />
        <MorphingDeckSigil />
        <FilmGrainCanvas />
        <SvgFilters />
        <ClickShockwave />
        <KineticCardThrow />
        <ScrollVelocityEdge velocityRef={velocityRef} />
        <KineticCursor />
        <Preloader onComplete={() => setPreloaderDone(true)} />

        <Navbar
          onNavigate={scrollToSection}
          sfxEnabled={sfxEnabled}
          onToggleSfx={handleToggleSfx}
        />

        <main className="relative z-10">
          {/* STAGE 1 -> STAGE 2: Spotlight Hero -> Pinned Full-Screen Manifesto Morph */}
          <HeroToManifestoMorph
            preloaderDone={preloaderDone}
            onDealClick={() => scrollToSection('work')}
            onContactClick={() => scrollToSection('contact')}
          />

          {/* STAGE 3: Unified Collector Pack Pull-Out -> Interactive Project Deck */}
          <ProjectDeck
            selectedProject={selectedProject}
            onSelectProject={handleSelectProject}
            onScrollToY={(y) => {
              if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 0.8 });
              else window.scrollTo({ top: y, behavior: 'smooth' });
            }}
          />

          {/* STAGE 4: Elan-Inspired Inverse-Transform Torch Dark Room */}
          <DarkRoom />

          {/* STAGE 5: Morphing Playing-Card Experience Ledger & Dispatches */}
          <ExperienceAndNotes />
        </main>

        {/* STAGE 6: Twin Playing-Card Split-Door Finale Morph */}
        <FinaleMorphStage onBackToTop={() => scrollToSection('hero')} />

        <CaseStudyDrawer
          project={selectedProject}
          originRect={originRect}
          onClose={() => {
            setSelectedProject(null);
            setOriginRect(null);
          }}
          onSelectProject={handleSelectProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
