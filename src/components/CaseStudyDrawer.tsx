import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Eye,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { CARD_BACK_URL, DEFAULT_PROJECT_ART } from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { GitDiagramViewer } from './GitDiagramViewer';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  originRect?: DOMRect | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem, sourceEl?: HTMLElement | null) => void;
}

/**
 * Refined Tactile Card Pull-Out + 180° Card-Cover Flip Dossier with Embedded GitDiagram.
 */
export function CaseStudyDrawer({
  project,
  originRect,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const wipeTweenRef = useRef<gsap.core.Tween | null>(null);

  const [archWipePct, setArchWipePct] = useState(0);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    setArchWipePct(0);
    closingRef.current = false;
  }, [project?.id]);

  // Tactile Pull-Out & 180° Turn-Over Reveal from clicked card DOMRect
  useLayoutEffect(() => {
    if (!project) return;
    const modalEl = modalCardRef.current;
    const backdropEl = backdropRef.current;
    if (!modalEl || !backdropEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(backdropEl, { opacity: 1 });
      gsap.set(modalEl, { clearProps: 'transform,opacity' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(backdropEl, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });

      const targetRect = modalEl.getBoundingClientRect();
      if (originRect && originRect.width > 20) {
        const dx = originRect.left + originRect.width / 2 - (targetRect.left + targetRect.width / 2);
        const dy = originRect.top + originRect.height / 2 - (targetRect.top + targetRect.height / 2);
        const sx = originRect.width / Math.max(1, targetRect.width);
        const sy = originRect.height / Math.max(1, targetRect.height);

        gsap.fromTo(
          modalEl,
          { x: dx, y: dy - 28, scaleX: sx, scaleY: sy, rotateY: 180, opacity: 0.94 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            rotateY: 0,
            opacity: 1,
            duration: 0.88,
            ease: 'expo.out',
            clearProps: 'transform',
          },
        );
      } else {
        gsap.fromTo(
          modalEl,
          { scale: 0.88, rotateY: 28, y: 24, opacity: 0 },
          {
            scale: 1,
            rotateY: 0,
            y: 0,
            opacity: 1,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }
    });

    return () => ctx.revert();
    // Run reveal choreography cleanly on modal open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(project)]);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    kineticAudio.playCardFlick(0.75);

    const modalEl = modalCardRef.current;
    const backdropEl = backdropRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!modalEl || !backdropEl || prefersReduced) {
      onClose();
      return;
    }

    const currentCardEl = project
      ? (document.querySelector(`[data-flip-card-id="card-${project.id}"]`) as HTMLElement | null)
      : null;
    const backRect = currentCardEl?.getBoundingClientRect() || originRect;
    const modalRect = modalEl.getBoundingClientRect();

    const tl = gsap.timeline({ onComplete: onClose });
    if (backRect && backRect.width > 20) {
      const dx = backRect.left + backRect.width / 2 - (modalRect.left + modalRect.width / 2);
      const dy = backRect.top + backRect.height / 2 - (modalRect.top + modalRect.height / 2);
      tl.to(
        modalEl,
        {
          x: dx,
          y: dy,
          scaleX: backRect.width / Math.max(1, modalRect.width),
          scaleY: backRect.height / Math.max(1, modalRect.height),
          rotateY: -180,
          opacity: 0.25,
          duration: 0.56,
          ease: 'power3.inOut',
        },
        0,
      );
    } else {
      tl.to(modalEl, { scale: 0.92, opacity: 0, duration: 0.24, ease: 'power2.in' }, 0);
    }
    tl.to(backdropEl, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.08);
  }, [onClose, originRect, project]);

  const animateView = useCallback(
    (targetPct: number) => {
      wipeTweenRef.current?.kill();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setArchWipePct(targetPct);
        return;
      }
      kineticAudio.playCardFlick(targetPct > 50 ? 1.12 : 0.9);
      const proxy = { v: archWipePct };
      wipeTweenRef.current = gsap.to(proxy, {
        v: targetPct,
        duration: 0.78,
        ease: 'power3.inOut',
        onUpdate: () => setArchWipePct(Math.round(proxy.v)),
      });
    },
    [archWipePct],
  );

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowLeft' && prevProject) {
        kineticAudio.playCardFlick(0.95);
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        kineticAudio.playCardFlick(1.05);
        onSelectProject(nextProject);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, prevProject, nextProject, handleClose, onSelectProject]);

  if (!project) return null;

  const artSrc = DEFAULT_PROJECT_ART[project.id];
  const topEdge = -16 + (archWipePct / 100) * 136;
  const botEdge = topEdge - 20;
  const clampPct = (v: number) => `${Math.max(-20, Math.min(130, v)).toFixed(1)}%`;
  const archClip = `polygon(0% 0%, ${clampPct(topEdge)} 0%, ${clampPct(botEdge)} 100%, 0% 100%)`;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#070709]/88 p-3 backdrop-blur-xl sm:p-6 lg:p-8"
      style={{ perspective: '2200px' }}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study dossier`}
    >
      <div
        ref={modalCardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[90vh] max-h-[820px] w-full max-w-[1160px] flex-col"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* BACK FACE (Custom Collector Card Back Stock shown during 180° Pull-Out Flip!) */}
        <div
          className="playing-card-shell pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden p-4"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#C8A96A]/55 bg-[#07050A]">
            <img
              src={CARD_BACK_URL}
              alt="Collector playing card back"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* FRONT FACE (Editorial Dossier & Embedded GitDiagram Viewer) */}
        <div
          className="cardstock-linen hairline-reactive relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#C8A96A]/45 shadow-[0_40px_140px_rgba(0,0,0,0.95)]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F2EFE9]/10 bg-[#0B0B0F] px-4 py-3.5 sm:px-7">
            <div className="flex items-center gap-3.5 font-mono-tech text-xs tracking-[0.16em]">
              <span className="font-bold text-[#FF2A85]">
                {project.rank}
                {project.suit}
              </span>
              <span className="text-[#C8A96A]">{project.code}</span>
              <span className="hidden text-[#9A9690] md:inline">{project.category}</span>
            </div>

            {/* Overview vs System Architecture Diagram Switch */}
            <div className="flex items-center rounded-lg border border-[#C8A96A]/30 bg-[#121216] p-0.5 font-mono-tech text-[10px]">
              <button
                onClick={() => animateView(0)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                  archWipePct <= 50
                    ? 'bg-[#C8A96A] font-semibold text-[#070709]'
                    : 'text-[#DCD8D0] hover:text-[#F2EFE9]'
                }`}
              >
                <Eye className="h-3 w-3" />
                <span>Overview</span>
              </button>
              <button
                onClick={() => animateView(100)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 uppercase tracking-[0.12em] transition-colors ${
                  archWipePct > 50
                    ? 'bg-[#FF2A85] font-semibold text-[#070709]'
                    : 'text-[#DCD8D0] hover:text-[#FF2A85]'
                }`}
              >
                <Cpu className="h-3 w-3" />
                <span>Architecture Diagram</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {prevProject && (
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(0.95);
                    onSelectProject(prevProject);
                  }}
                  className="flex h-8 items-center gap-1 rounded-lg border border-[#F2EFE9]/15 bg-[#121216] px-2.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#DCD8D0] hover:border-[#C8A96A] hover:text-[#F2EFE9]"
                  title={`Previous project: ${prevProject.title}`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Prev</span>
                </button>
              )}
              {nextProject && (
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(1.05);
                    onSelectProject(nextProject);
                  }}
                  className="flex h-8 items-center gap-1 rounded-lg border border-[#F2EFE9]/15 bg-[#121216] px-2.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#DCD8D0] hover:border-[#C8A96A] hover:text-[#F2EFE9]"
                  title={`Next project: ${nextProject.title}`}
                >
                  <span className="hidden md:inline">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                onClick={handleClose}
                className="flex h-8 items-center gap-1.5 rounded-lg border border-[#F2EFE9]/20 bg-[#121216] px-2.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#F2EFE9] hover:border-[#FF2A85] hover:text-[#FF2A85]"
                aria-label="Close case study"
                title="Close Dossier (ESC)"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Body Split with Smooth Cardstock Wipe into Live GitDiagram */}
          <div className="relative flex-1 overflow-hidden">
            {/* Layer 1: Editorial Project Dossier */}
            <div className="grid h-full grid-cols-1 overflow-y-auto lg:grid-cols-12">
              <div className="flex flex-col justify-between border-b border-[#F2EFE9]/10 bg-[#0A0A0D] p-5 sm:p-7 lg:col-span-6 lg:border-b-0 lg:border-r">
                <div className="overflow-hidden rounded-xl border border-[#F2EFE9]/15 bg-[#070709]">
                  <img src={artSrc} alt={project.title} className="aspect-[16/10] w-full object-cover" />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl border border-[#F2EFE9]/10 bg-[#121216] p-3">
                      <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#C8A96A]">
                        {metric.label}
                      </div>
                      <div className="mt-1 font-grotesk text-xs font-semibold text-[#F2EFE9] sm:text-sm">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#F2EFE9]/20 bg-[#121216] px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F2EFE9] hover:border-[#C8A96A] hover:text-[#C8A96A]"
                  >
                    <Github className="h-4 w-4 shrink-0" />
                    Source Repo
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FF2A85] px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#070709] hover:bg-[#F2EFE9]"
                    >
                      Live Deploy
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-7 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8A96A]">
                  <span>
                    {project.role} · {project.year}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#F2EFE9] sm:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-1.5 font-grotesk text-base text-[#DCD8D0] sm:text-lg">
                  {project.subtitle}
                </p>
                <p className="mt-4 max-w-[60ch] text-[14.5px] leading-[1.68] text-[#DCD8D0]/90">
                  {project.summary}
                </p>

                <div className="mt-6 border-t border-[#F2EFE9]/10 pt-5">
                  <div className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FF2A85]">
                    Architecture &amp; Engineering
                  </div>
                  <ul className="space-y-2.5">
                    {project.architecture.map((line, i) => (
                      <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-[#DCD8D0]">
                        <span className="mt-1 font-mono-tech text-xs text-[#C8A96A]">0{i + 1}</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#F2EFE9]/10 pt-5">
                  <div className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8A96A]">
                    Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#F2EFE9]/14 bg-[#121216] px-2.5 py-1 font-mono-tech text-xs text-[#F2EFE9]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 2: Interactive GitDiagram System Architecture */}
            <div
              className="absolute inset-0 z-20 bg-[#09090b] p-3 sm:p-5"
              style={{
                clipPath: archClip,
                pointerEvents: archWipePct > 20 ? 'auto' : 'none',
              }}
            >
              <GitDiagramViewer key={project.id} projectId={project.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
