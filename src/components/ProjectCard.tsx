import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { DEFAULT_PROJECT_ART } from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { SPRING_CARD } from '../lib/motion';
import { PlayingCardChrome } from './PlayingCardChrome';

interface ProjectCardProps {
  project: ProjectItem;
  isSelected: boolean;
  onOpen: (project: ProjectItem, sourceEl?: HTMLElement | null) => void;
  onTiltChange?: (rx: number, ry: number) => void;
}

/**
 * Unslopped 120fps collector playing card powered by Motion.dev spring physics.
 * Removed marching electric SVG arc, RGB chromatic glitch pulse, and neon dwell bar.
 */
export function ProjectCard({ project, isSelected, onOpen, onTiltChange }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 280, damping: 26, mass: 0.7 });
  const rotateY = useSpring(rawRy, { stiffness: 280, damping: 26, mass: 0.7 });

  const artSrc = DEFAULT_PROJECT_ART[project.id];

  const handleEnter = () => {
    kineticAudio.playCardFlick(0.95 + Math.random() * 0.15);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const ox = (e.clientX - rect.left) / rect.width - 0.5;
    const oy = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = -oy * 10;
    const ry = ox * 10;
    rawRx.set(rx);
    rawRy.set(ry);
    onTiltChange?.(rx, ry);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    onTiltChange?.(0, 0);
  };

  return (
    <motion.div
      transition={SPRING_CARD}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      className="shrink-0"
      style={{
        opacity: isSelected ? 0 : 1,
        width: 'clamp(242px, 20.5vw, 296px)',
        perspective: 1200,
      }}
    >
      <motion.div
        ref={cardRef}
        data-flip-card-id={`card-${project.id}`}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={(e) => {
          kineticAudio.playOpenDossier();
          onOpen(project, e.currentTarget);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            kineticAudio.playOpenDossier();
            onOpen(project, e.currentTarget);
          }
        }}
        title={`Open ${project.title} case study and architecture diagram`}
        className="playing-card-shell group relative flex aspect-[2.5/3.42] w-full cursor-pointer flex-col justify-between overflow-hidden p-8 transition-[border-color] duration-200 hover:border-[#c8a96a]/65 select-none"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <PlayingCardChrome rank={project.rank} suit={project.suit} tone={project.suitTone} compact />

        {/* Inner Court Frame */}
        <div className="relative z-10 flex h-full flex-col justify-between rounded-lg border border-[#c8a96a]/25 bg-[#0c0b0f]/90 p-2.5">
          <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[11px] text-[#847f77]">
            <span>{project.code}</span>
            <span>{project.year}</span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-[#f2efe9]/10 bg-[#09090b]">
            <img
              src={artSrc}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              draggable={false}
            />
          </div>

          <div className="mt-2.5 flex flex-1 flex-col justify-between text-center">
            <div>
              <h3 className="font-display text-xl font-semibold leading-tight text-[#f2efe9] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#b9b4ab]">
                {project.subtitle}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-[#f2efe9]/8 pt-2 font-mono-tech text-[11px]">
              <span className="truncate text-[#847f77]">{project.stack.slice(0, 2).join(' · ')}</span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[#c8a96a] transition-colors group-hover:text-[#f2efe9]">
                <span>Open</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
