import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/profile';
import { DEFAULT_PROJECT_ART } from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { PlayingCardChrome } from './PlayingCardChrome';

interface ProjectCardProps {
  project: ProjectItem;
  isSelected: boolean;
  onOpen: (project: ProjectItem, sourceEl?: HTMLElement | null) => void;
  onTiltChange?: (rx: number, ry: number) => void;
}

export function ProjectCard({ project, isSelected, onOpen, onTiltChange }: ProjectCardProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const chargeRafRef = useRef<number>(0);
  const chargeStartRef = useRef<number>(0);
  const currentChargeRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);

  const [rgbPulse, setRgbPulse] = useState(false);
  const [foilPos, setFoilPos] = useState(50);
  const [isCharged, setIsCharged] = useState(false);

  const artSrc = DEFAULT_PROJECT_ART[project.id];

  const stopLoop = () => {
    if (chargeRafRef.current) {
      cancelAnimationFrame(chargeRafRef.current);
      chargeRafRef.current = 0;
    }
  };

  const runChargeLoop = () => {
    stopLoop();
    const tick = (now: number) => {
      const el = innerRef.current;
      if (!el) return;
      if (isHoveredRef.current) {
        const next = Math.min(1, (now - chargeStartRef.current) / 1400);
        currentChargeRef.current = next;
        el.style.setProperty('--charge', next.toFixed(3));
        if (next > 0.2 && !isCharged) setIsCharged(true);
        if (next < 1) chargeRafRef.current = requestAnimationFrame(tick);
      } else {
        const next = Math.max(0, currentChargeRef.current - 0.055);
        currentChargeRef.current = next;
        el.style.setProperty('--charge', next.toFixed(3));
        if (next <= 0.12) setIsCharged(false);
        if (next > 0.002) chargeRafRef.current = requestAnimationFrame(tick);
      }
    };
    chargeRafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => stopLoop(), []);

  const handleEnter = () => {
    isHoveredRef.current = true;
    chargeStartRef.current = performance.now() - currentChargeRef.current * 1400;
    runChargeLoop();
    kineticAudio.playCardFlick(0.95 + Math.random() * 0.2);
    setRgbPulse(false);
    requestAnimationFrame(() => setRgbPulse(true));
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ox = (e.clientX - rect.left) / rect.width - 0.5;
    const oy = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = -oy * 13;
    const ry = ox * 13;
    el.style.transform = `perspective(1200px) translateZ(18px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    el.style.setProperty('--lx', `${((ox + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--ly', `${((oy + 0.5) * 100).toFixed(1)}%`);
    setFoilPos((ox + 0.5) * 100);
    onTiltChange?.(rx, ry);
  };

  const handleLeave = () => {
    isHoveredRef.current = false;
    runChargeLoop();
    const el = innerRef.current;
    if (el) el.style.transform = '';
    setFoilPos(50);
    onTiltChange?.(0, 0);
  };

  return (
    <motion.div
      layoutId={`deck-card-${project.id}`}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      className="shrink-0"
      style={{
        opacity: isSelected ? 0 : 1,
        width: 'clamp(242px, 20.5vw, 296px)',
      }}
    >
      <div
        ref={innerRef}
        data-flip-card-id={`card-${project.id}`}
        data-cursor="DRAG"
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
        title={`Open ${project.title} Case Study & System Architecture Diagram`}
        className="charge-card playing-card-shell group relative flex aspect-[2.5/3.42] w-full cursor-pointer flex-col justify-between overflow-hidden px-9 py-10 transition-transform duration-200 ease-out select-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <PlayingCardChrome rank={project.rank} suit={project.suit} tone={project.suitTone} compact />

        {/* Holographic diagonal foil sheen */}
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            backgroundImage:
              'linear-gradient(115deg, transparent 30%, rgba(200,169,106,0.34) 48%, rgba(255,42,133,0.28) 52%, transparent 70%)',
            backgroundSize: '240% 240%',
            backgroundPosition: `${100 - foilPos}% ${foilPos}%`,
            mixBlendMode: 'screen',
          }}
        />

        {/* Animated electric SVG arc border when dwelling */}
        <svg
          className="pointer-events-none absolute inset-0 z-30 h-full w-full rounded-[14px] transition-opacity duration-300"
          style={{ opacity: isCharged ? 1 : 0 }}
          viewBox="0 0 300 410"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="296"
            height="406"
            rx="12"
            fill="none"
            stroke="#FF2A85"
            strokeWidth="2.6"
            strokeDasharray="64 36 18 42"
            className="electric-border-arc"
            style={{ filter: 'drop-shadow(0 0 8px #FF2A85)' }}
          />
        </svg>

        {/* Classic Playing-Card Inner Court Frame */}
        <div className="relative z-10 flex h-full flex-col justify-between border border-[#C8A96A]/45 bg-[#0A080D]/82 p-2">
          <div className="mb-1 flex items-center justify-between font-mono-tech text-[8.5px] uppercase tracking-[0.16em] text-[#C8A96A]">
            <span>{project.code} · {project.year}</span>
            <span className="text-[#DCD8D0]/70 group-hover:text-[#FF2A85]">CASE STUDY</span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#C8A96A]/30 bg-[#070609]">
            <img
              src={artSrc}
              alt={`${project.title} preview`}
              className={`h-full w-full object-cover ${rgbPulse ? 'rgb-pulse-active' : 'transition-transform duration-500 group-hover:scale-[1.06]'}`}
              draggable={false}
            />
          </div>

          <div className="mt-2 flex flex-1 flex-col justify-between text-center">
            <div>
              <h3 className="font-display text-xl font-extrabold uppercase leading-[0.95] tracking-[0.02em] text-[#F2EFE9] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#DCD8D0]/85">
                {project.subtitle}
              </p>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-[#C8A96A]/22 pt-2 font-mono-tech text-[8.5px] uppercase tracking-[0.14em]">
              <span className="truncate text-[#C8A96A]">{project.stack.slice(0, 2).join(' · ')}</span>
              <span className="inline-flex shrink-0 items-center gap-1 border border-[#C8A96A]/45 bg-[#121017] px-2 py-0.5 text-[#F2EFE9] transition-colors group-hover:border-[#FF2A85] group-hover:bg-[#FF2A85] group-hover:text-[#070509]">
                <span>Open</span>
                <ArrowUpRight className="h-2.5 w-2.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom dwell-charge ignition line */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-30 h-[2.5px] bg-gradient-to-r from-[#C8A96A] via-[#FF2A85] to-[#FFF0F6]"
          style={{ width: 'calc(var(--charge, 0) * 100%)', boxShadow: '0 0 16px #FF2A85' }}
        />
      </div>
    </motion.div>
  );
}
