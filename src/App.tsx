import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/profile';
import { kineticAudio } from './lib/kineticAudio';
import { FilmGrainCanvas } from './components/FilmGrainCanvas';
import { AmbientWorld } from './components/AmbientWorld';
import { KineticCursor } from './components/KineticCursor';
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
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState(false);

  // Lenis synced cleanly with GSAP ticker + ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (t: number) => lenis.raf(t * 1000);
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

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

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
        lenisRef.current.scrollTo(y, { duration: 1.15 });
        return;
      }
      if (id === 'contact') {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        lenisRef.current.scrollTo(maxY, { duration: 1.15 });
        return;
      }
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090b] text-[#f2efe9]">
        <AmbientWorld />
        <FilmGrainCanvas />
        <KineticCursor />
        <Preloader onComplete={() => setPreloaderDone(true)} />

        <Navbar
          onNavigate={scrollToSection}
          sfxEnabled={sfxEnabled}
          onToggleSfx={handleToggleSfx}
        />

        <main className="relative z-10">
          <HeroToManifestoMorph
            preloaderDone={preloaderDone}
            onDealClick={() => scrollToSection('work')}
            onContactClick={() => scrollToSection('contact')}
          />

          <ProjectDeck
            selectedProject={selectedProject}
            onSelectProject={handleSelectProject}
            onScrollToY={(y) => {
              if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 0.75 });
              else window.scrollTo({ top: y, behavior: 'smooth' });
            }}
          />

          <DarkRoom />

          <ExperienceAndNotes />
        </main>

        <FinaleMorphStage onBackToTop={() => scrollToSection('hero')} />

        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={handleSelectProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
