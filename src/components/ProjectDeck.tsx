import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { DEFAULT_PROJECT_ART } from '../lib/defaultAssets';
import { DeckPackCover } from './DeckPackCover';
import { ProjectCard } from './ProjectCard';
import { MaskedHeading } from './MaskedHeading';
import { kineticAudio } from '../lib/kineticAudio';

gsap.registerPlugin(ScrollTrigger);

interface ProjectDeckProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem, sourceEl?: HTMLElement | null) => void;
  onScrollToY?: (y: number) => void;
}

const PULL_PHASE_END = 0.38;

export function ProjectDeck({ selectedProject, onSelectProject, onScrollToY }: ProjectDeckProps) {
  const [viewMode, setViewMode] = useState<'deck' | 'index'>('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredRow, setHoveredRow] = useState<ProjectItem | null>(null);
  const [isPacked, setIsPacked] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const packBoxRef = useRef<HTMLDivElement>(null);
  const packLidRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bendTargetsRef = useRef<Map<number, { rx: number; ry: number }>>(new Map());
  const listRef = useRef<HTMLDivElement>(null);
  const peekCardRef = useRef<HTMLDivElement>(null);
  const peekQuickX = useRef<((v: number) => void) | null>(null);
  const peekQuickY = useRef<((v: number) => void) | null>(null);
  const progressRef = useRef(0);

  const computeStride = () => {
    const first = cardWrapperRefs.current[0];
    const w = first ? first.getBoundingClientRect().width : 276;
    const gap = window.innerWidth < 640 ? 20 : 28;
    return w + gap;
  };

  /**
   * Unified Collector Deck Choreography:
   * - 0.00 -> 0.38 (Pull Phase): Pack sits centered; lid hinges open while all 7 cards deal onto table.
   * - 0.38 -> 1.00 (Focus Phase): Pulled cards glide across focus with sympathetic hover tilt.
   */
  const applyUnifiedDeckPose = (progress: number) => {
    const track = trackRef.current;
    const cards = cardWrapperRefs.current.filter(Boolean) as HTMLDivElement[];
    const total = cards.length;
    if (!track || total === 0) return;

    const stride = computeStride();

    if (progress <= PULL_PHASE_END) {
      const pull = Math.max(0, Math.min(1, progress / PULL_PHASE_END));
      const easedTrack = 1 - Math.pow(1 - pull, 3);
      const trackX = stride * (1 - easedTrack);
      track.style.transform = `translate3d(${trackX.toFixed(1)}px, 0, 0)`;

      if (packLidRef.current) {
        const lidOpen = Math.min(1, pull / 0.26);
        packLidRef.current.style.transform = `rotateX(${(-lidOpen * 124).toFixed(1)}deg)`;
      }
      setIsPacked((prev) => (prev === (pull < 0.05) ? prev : pull < 0.05));

      if (packBoxRef.current) {
        packBoxRef.current.style.opacity = String(0.95 + 0.05 * pull);
      }

      cards.forEach((el, i) => {
        const raw = Math.max(0, Math.min(1, (pull - 0.12 - i * 0.082) / 0.36));
        const t = 1 - Math.pow(1 - raw, 3);
        const pullX = -(i + 1) * stride * (1 - t);

        const targetFocus = Math.exp(-(i * i) * 1.45);
        const targetFan = Math.max(-13, Math.min(13, i * -6.0));
        const targetRotY = Math.max(-18, Math.min(18, i * -8.5));
        const bend = bendTargetsRef.current.get(i) || { rx: 0, ry: 0 };

        const curRotY = targetRotY * t + bend.ry * t;
        const curRotZ = -4 * (1 - t) + targetFan * t;
        const curY = -18 * targetFocus * t;
        const curZ = (130 * targetFocus - i * 96) * t - (1 - t) * (i * 8 + 40);
        const curScale = 0.88 + (0.93 + 0.09 * targetFocus - 0.88) * t;

        el.style.transform = `translate3d(${pullX.toFixed(1)}px, ${curY.toFixed(1)}px, ${curZ.toFixed(1)}px) rotateX(${(bend.rx * t).toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg) rotateZ(${curRotZ.toFixed(2)}deg) scale(${curScale.toFixed(3)})`;
        el.style.opacity = raw <= 0.04 ? '0' : String(Math.min(1, raw * 4).toFixed(2));
        el.style.pointerEvents = t > 0.25 ? 'auto' : 'none';
        el.style.zIndex = t > 0.15 ? String(200 - i * 20) : String(10 - i);
      });

      setActiveIndex(0);
      return;
    }

    if (packLidRef.current) {
      packLidRef.current.style.transform = 'rotateX(-124deg)';
    }
    setIsPacked((prev) => (prev ? false : prev));

    const panP = Math.max(0, Math.min(1, (progress - PULL_PHASE_END) / (1 - PULL_PHASE_END)));
    const centerFloat = panP * (total - 1);
    const translateX = -centerFloat * stride;
    track.style.transform = `translate3d(${translateX.toFixed(1)}px, 0, 0)`;

    cards.forEach((el, i) => {
      const isMobile = window.innerWidth < 768;
      const delta = i - centerFloat;
      const focus = Math.exp(-(delta * delta) * 1.45);
      const fanAngle = isMobile
        ? Math.max(-7, Math.min(7, delta * -3.5))
        : Math.max(-13, Math.min(13, delta * -6.0));
      const rotY = isMobile
        ? Math.max(-8, Math.min(8, delta * -4))
        : Math.max(-18, Math.min(18, delta * -8.5));
      const bend = bendTargetsRef.current.get(i) || { rx: 0, ry: 0 };
      const y = (isMobile ? -10 : -18) * focus;
      const z = (isMobile ? 70 : 130) * focus - Math.abs(delta) * (isMobile ? 55 : 96);
      const scale = 0.93 + 0.09 * focus;

      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${bend.rx.toFixed(2)}deg) rotateY(${(rotY + bend.ry).toFixed(2)}deg) rotateZ(${fanAngle.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
      el.style.zIndex = String(Math.round(200 - Math.abs(delta) * 20));
    });

    const nearest = Math.max(0, Math.min(total - 1, Math.round(centerFloat)));
    setActiveIndex((prev) => (prev === nearest ? prev : nearest));
  };

  const handleCardTilt = (sourceIdx: number, rx: number, ry: number) => {
    if (Math.abs(rx) < 0.01 && Math.abs(ry) < 0.01) {
      bendTargetsRef.current.clear();
    } else {
      PROJECTS.forEach((_, idx) => {
        if (idx === sourceIdx) {
          bendTargetsRef.current.set(idx, { rx: 0, ry: 0 });
        } else {
          const dist = Math.abs(idx - sourceIdx);
          const weight = Math.exp(-dist * 0.55) * 0.85;
          bendTargetsRef.current.set(idx, { rx: rx * weight, ry: ry * weight });
        }
      });
    }
    applyUnifiedDeckPose(progressRef.current);
  };

  const scrollDeckToProgress = (targetProgress: number) => {
    const st = stRef.current;
    if (!st) {
      progressRef.current = targetProgress;
      applyUnifiedDeckPose(targetProgress);
      return;
    }
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    if (onScrollToY) {
      onScrollToY(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (viewMode !== 'deck') return;
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyUnifiedDeckPose(PULL_PHASE_END);
      return;
    }

    applyUnifiedDeckPose(progressRef.current);

    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        id: 'project-deck',
        trigger: section,
        start: 'top top',
        end: () =>
          window.innerWidth < 768
            ? `+=${Math.max(2400, PROJECTS.length * computeStride() * 1.2)}`
            : `+=${Math.max(4400, PROJECTS.length * computeStride() * 2.25)}`,
        pin: true,
        scrub: window.innerWidth < 768 ? 0.85 : 1.4,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 20,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          applyUnifiedDeckPose(self.progress);
        },
      });
    }, sectionRef);

    const onResize = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh(true);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      stRef.current = null;
      ctx.revert();
    };
  }, [viewMode]);

  useEffect(() => {
    if (viewMode !== 'index' || !peekCardRef.current) return;
    peekQuickX.current = gsap.quickTo(peekCardRef.current, 'x', { duration: 0.45, ease: 'power3.out' });
    peekQuickY.current = gsap.quickTo(peekCardRef.current, 'y', { duration: 0.45, ease: 'power3.out' });
    return () => {
      peekQuickX.current = null;
      peekQuickY.current = null;
    };
  }, [viewMode]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh(true);
    });
    return () => cancelAnimationFrame(id);
  }, [viewMode]);

  const handleDealFromPack = () => {
    if (viewMode !== 'deck') return;
    kineticAudio.playCardFlick(1.15);
    if (progressRef.current < PULL_PHASE_END + 0.01) {
      scrollDeckToProgress(PULL_PHASE_END + 0.04);
    } else {
      scrollDeckToProgress(0);
    }
  };

  const jumpToCardIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    const project = PROJECTS[clamped];
    if (!project) return;
    kineticAudio.playCardFlick(1.0);
    if (clamped === activeIndex && !isPacked) {
      onSelectProject(project);
      return;
    }
    const targetP = PULL_PHASE_END + 0.02 + (clamped / Math.max(1, PROJECTS.length - 1)) * (1 - PULL_PHASE_END - 0.02);
    scrollDeckToProgress(targetP);
  };

  const stepCard = (delta: -1 | 1) => {
    if (isPacked) {
      scrollDeckToProgress(PULL_PHASE_END + 0.04);
      return;
    }
    const nextIdx = Math.max(0, Math.min(PROJECTS.length - 1, activeIndex + delta));
    kineticAudio.playCardFlick(delta > 0 ? 1.06 : 0.94);
    const targetP = PULL_PHASE_END + 0.02 + (nextIdx / Math.max(1, PROJECTS.length - 1)) * (1 - PULL_PHASE_END - 0.02);
    scrollDeckToProgress(targetP);
  };

  const currentProject = PROJECTS[activeIndex] || PROJECTS[0];

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-transparent ${
        viewMode === 'deck' ? 'flex h-screen flex-col justify-between pb-16 pt-16 sm:pb-20 sm:pt-16' : 'py-24 pb-32 sm:py-28'
      }`}
      style={{ perspective: '1600px' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 50% 52%, rgba(255,42,133,0.11), rgba(200,169,106,0.05) 44%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Streamlined Section Header: Pure View Switcher & Project Counter */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#F2EFE9]/12 pb-3.5">
          <div>
            <div className="mb-1 font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#C8A96A]">
              03 // Selected Works · {PROJECTS.length} Systems
            </div>
            <MaskedHeading
              lines={['THE PROJECT DECK']}
              className="font-display text-3xl font-extrabold uppercase leading-[0.9] tracking-[0.01em] text-[#F2EFE9] sm:text-5xl lg:text-6xl"
            />
          </div>

          <div className="flex flex-nowrap items-center gap-2">
            <div className="flex shrink-0 items-center border border-[#F2EFE9]/14 bg-[#121216] p-1 font-mono-tech text-[9.5px]">
              <button
                onClick={() => setViewMode('deck')}
                title="View projects as interactive 3D playing cards"
                className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-1 uppercase tracking-[0.14em] transition-colors ${
                  viewMode === 'deck' ? 'bg-[#FF2A85] font-semibold text-[#070709]' : 'text-[#9A9690] hover:text-[#F2EFE9]'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Deck View</span>
              </button>
              <button
                onClick={() => setViewMode('index')}
                title="View projects as a scannable editorial list"
                className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-1 uppercase tracking-[0.14em] transition-colors ${
                  viewMode === 'index' ? 'bg-[#FF2A85] font-semibold text-[#070709]' : 'text-[#9A9690] hover:text-[#F2EFE9]'
                }`}
              >
                <List className="h-3 w-3" />
                <span>List View</span>
              </button>
            </div>

            {viewMode === 'deck' && (
              <div className="hidden shrink-0 border border-[#C8A96A]/35 bg-[#121216] px-2.5 py-1.5 font-mono-tech text-[11px] text-[#F2EFE9] sm:block">
                <span className="text-[#FF2A85]">{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="mx-1 text-[#9A9690]">/</span>
                <span>{String(PROJECTS.length).padStart(2, '0')}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {viewMode === 'deck' ? (
        <>
          <div className="relative z-20 flex flex-1 items-center overflow-visible py-2" style={{ perspective: '1600px' }}>
            <div
              className="relative flex w-full items-center"
              style={{ paddingLeft: 'calc(50vw - clamp(121px, 10.25vw, 148px))', transformStyle: 'preserve-3d' }}
            >
              <div ref={trackRef} className="relative flex items-center gap-[20px] sm:gap-[28px] will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
                <div className="pointer-events-auto absolute right-[calc(100%+20px)] top-1/2 -translate-y-1/2 sm:right-[calc(100%+28px)]">
                  <DeckPackCover
                    ref={packBoxRef}
                    lidRef={packLidRef}
                    isPacked={isPacked}
                    cardCount={PROJECTS.length}
                    onDrawPack={handleDealFromPack}
                  />
                </div>
                {PROJECTS.map((project, idx) => (
                  <div
                    key={project.id}
                    ref={(el) => {
                      cardWrapperRefs.current[idx] = el;
                    }}
                    className="shrink-0 will-change-transform"
                    style={{ transformOrigin: '50% 80%', transformStyle: 'preserve-3d' }}
                  >
                    <ProjectCard
                      project={project}
                      isSelected={selectedProject?.id === project.id}
                      onOpen={onSelectProject}
                      onTiltChange={(rx, ry) => handleCardTilt(idx, rx, ry)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Functional Project Navigation Strip: Prev / Rank Selectors / Next */}
          <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EFE9]/10 pt-3 font-mono-tech text-[10px] tracking-[0.14em]">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => stepCard(-1)}
                  disabled={!isPacked && activeIndex === 0}
                  title="Previous project card"
                  className="flex h-7 items-center gap-1 border border-[#C8A96A]/35 px-2 text-[#C8A96A] transition-colors hover:border-[#FF2A85] hover:text-[#F2EFE9] disabled:opacity-35"
                >
                  <ArrowLeft className="h-3 w-3" />
                </button>
                {PROJECTS.map((p, idx) => {
                  const isActive = idx === activeIndex && !isPacked;
                  return (
                    <button
                      key={p.id}
                      onClick={() => jumpToCardIndex(idx)}
                      title={isActive ? `Open ${p.title} Case Study` : `Focus ${p.title}`}
                      className={`whitespace-nowrap px-2.5 py-1 transition-all ${
                        isActive
                          ? 'border border-[#FF2A85] bg-[#FF2A85]/20 text-[#F2EFE9]'
                          : 'border border-transparent text-[#9A9690] hover:border-[#C8A96A]/45 hover:text-[#C8A96A]'
                      }`}
                    >
                      <span className="font-bold">
                        {p.rank}
                        {p.suit}
                      </span>
                      {isActive && <span className="ml-1.5 hidden text-[#C8A96A] sm:inline">· {p.title}</span>}
                    </button>
                  );
                })}
                <button
                  onClick={() => stepCard(1)}
                  disabled={!isPacked && activeIndex === PROJECTS.length - 1}
                  title="Next project card"
                  className="flex h-7 items-center gap-1 border border-[#C8A96A]/35 px-2 text-[#C8A96A] transition-colors hover:border-[#FF2A85] hover:text-[#F2EFE9] disabled:opacity-35"
                >
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <span className="hidden text-[#9A9690] lg:inline">
                {isPacked
                  ? 'SCROLL OR CLICK COLLECTOR PACK TO DEAL PROJECTS'
                  : `CLICK "${currentProject.title.toUpperCase()}" TO INSPECT ARCHITECTURE & REPO`}
              </span>
            </div>
          </div>
        </>
      ) : (
        /* Editorial List Mode with Liquid Row Fill + Arched Floating Card Preview */
        <div
          ref={listRef}
          onPointerMove={(e) => {
            const rect = listRef.current?.getBoundingClientRect();
            if (!rect) return;
            peekQuickX.current?.(Math.min(Math.max(e.clientX - rect.left + 36, 120), rect.width - 290));
            peekQuickY.current?.(e.clientY - rect.top - 140);
          }}
          onPointerLeave={() => setHoveredRow(null)}
          className="relative z-20 mx-auto mt-8 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <div className="divide-y divide-[#C8A96A]/22 border-b border-[#C8A96A]/22">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                onPointerEnter={() => {
                  setHoveredRow(p);
                  kineticAudio.playCardFlick(1.0);
                }}
                onClick={() => {
                  kineticAudio.playOpenDossier();
                  onSelectProject(p);
                }}
                className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden py-7 text-left transition-colors sm:flex-row sm:items-center sm:px-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gradient-to-t from-[#FF2A85]/14 via-[#FF2A85]/6 to-transparent transition-transform duration-300 ease-out group-hover:scale-y-100"
                />

                <div className="flex items-baseline gap-6 transition-transform duration-300 group-hover:translate-x-2">
                  <span className="w-10 shrink-0 font-mono-tech text-sm text-[#C8A96A] group-hover:text-[#FF2A85]">
                    {p.rank}
                    {p.suit}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold uppercase text-[#F2EFE9] group-hover:text-[#C8A96A] sm:text-4xl">
                      {p.title}
                    </h3>
                    <p className="font-accent mt-1 max-w-xl text-base italic text-[#DCD8D0]/75 sm:text-lg">
                      {p.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 pl-16 sm:pl-0">
                  <span className="hidden font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#9A9690] md:inline">
                    {p.stack.slice(0, 3).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-2 border border-[#C8A96A]/35 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8A96A] transition-colors group-hover:border-[#FF2A85] group-hover:bg-[#FF2A85] group-hover:text-[#07050A]">
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div
            ref={peekCardRef}
            className={`pointer-events-none absolute left-0 top-0 z-30 hidden w-[250px] overflow-hidden rounded-t-[130px] rounded-b-xl border border-[#C8A96A]/65 bg-[#0F0B14] p-2 shadow-[0_32px_70px_rgba(0,0,0,0.94),0_0_28px_rgba(255,42,133,0.22)] transition-opacity duration-200 will-change-transform lg:block ${
              hoveredRow ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ rotate: '-3deg' }}
          >
            {hoveredRow && (
              <>
                <div className="overflow-hidden rounded-t-[122px] rounded-b-md border border-[#C8A96A]/35">
                  <img
                    src={DEFAULT_PROJECT_ART[hoveredRow.id]}
                    alt={hoveredRow.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between px-2 pb-1 font-mono-tech text-[9px] uppercase tracking-[0.16em]">
                  <span className="text-[#C8A96A]">{hoveredRow.code}</span>
                  <span className="text-[#FF2A85]">Open Dossier →</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
