import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { kineticAudio } from '../lib/kineticAudio';
import { SPRING_CRISP } from '../lib/motion';

interface NavbarProps {
  onNavigate: (id: string) => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', suit: '♠' },
  { id: 'about', label: 'About', suit: '♦' },
  { id: 'work', label: 'Projects', suit: '♣' },
  { id: 'experience', label: 'Experience', suit: '♥' },
  { id: 'contact', label: 'Contact', suit: 'A' },
];

/**
 * Quiet, unslopped navigation chrome:
 * - No neon viewport perimeter laser.
 * - Clean hairline rounded-lg surfaces with Motion.dev layoutId active pill.
 */
export function Navbar({ onNavigate, sfxEnabled, onToggleSfx }: NavbarProps) {
  const [activeId, setActiveId] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      setScrollPct(pct);

      const threshold = window.innerHeight * 0.42;
      let current = window.scrollY >= window.innerHeight * 1.85 ? 'about' : 'hero';
      for (const item of DOCK_ITEMS) {
        if (item.id === 'hero' || item.id === 'about') continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) current = item.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeItem = DOCK_ITEMS.find((d) => d.id === activeId) || DOCK_ITEMS[0];

  return (
    <>
      {/* Top-Left Return-to-Home Stamp */}
      <button
        onClick={() => {
          kineticAudio.playCardFlick(1.1);
          onNavigate('hero');
        }}
        title="Scroll back to top"
        className="fixed left-4 top-4 z-[120] flex items-center gap-3 rounded-lg border border-[#f2efe9]/10 bg-[#121116]/85 px-3 py-2 backdrop-blur-md transition-[border-color,background-color] hover:border-[#c8a96a]/45 sm:left-6 sm:top-6"
      >
        <span className="font-display text-base font-semibold leading-none text-[#f2efe9]">
          A<span className="ml-0.5 text-[#c8a96a]">♠</span>
        </span>
        <span className="h-3.5 w-px bg-[#f2efe9]/12" />
        <span className="font-mono-tech text-xs text-[#b9b4ab]">
          {PROFILE.monogram}
        </span>
      </button>

      {/* Top-Right Section Progress & Audio Toggle */}
      <div className="fixed right-4 top-4 z-[120] flex items-center gap-2 sm:right-6 sm:top-6">
        <div className="hidden items-center gap-2.5 rounded-lg border border-[#f2efe9]/10 bg-[#121116]/85 px-3 py-2 font-mono-tech text-xs backdrop-blur-md sm:flex">
          <span className="text-[#c8a96a]">{activeItem.suit}</span>
          <span className="text-[#f2efe9]">{activeItem.label}</span>
          <span className="h-3 w-px bg-[#f2efe9]/12" />
          <span className="w-9 text-right text-[#847f77]">{Math.round(scrollPct * 100)}%</span>
        </div>

        <button
          onClick={onToggleSfx}
          title={sfxEnabled ? 'Mute sound effects' : 'Enable subtle sound effects'}
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono-tech text-xs backdrop-blur-md transition-[border-color,background-color,color] ${
            sfxEnabled
              ? 'border-[#c8a96a]/50 bg-[#19181e] text-[#f2efe9]'
              : 'border-[#f2efe9]/10 bg-[#121116]/85 text-[#b9b4ab] hover:border-[#f2efe9]/25 hover:text-[#f2efe9]'
          }`}
        >
          {sfxEnabled ? (
            <Volume2 className="h-4 w-4 text-[#c8a96a]" strokeWidth={1.5} />
          ) : (
            <VolumeX className="h-4 w-4 text-[#847f77]" strokeWidth={1.5} />
          )}
          <span className="hidden md:inline">{sfxEnabled ? 'Sound on' : 'Sound off'}</span>
        </button>
      </div>

      {/* Bottom-Center Quiet Navigation Dock */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-4 left-1/2 z-[130] flex -translate-x-1/2 items-center gap-1 rounded-xl border border-[#f2efe9]/10 bg-[#121116]/90 p-1.5 backdrop-blur-xl sm:bottom-6"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                kineticAudio.playCardFlick(0.95);
                onNavigate(item.id);
              }}
              className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono-tech text-xs transition-colors sm:px-4 sm:py-1.5 ${
                isActive ? 'text-[#09090b] font-medium' : 'text-[#b9b4ab] hover:text-[#f2efe9]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={SPRING_CRISP}
                  className="absolute inset-0 -z-10 rounded-lg bg-[#f2efe9]"
                />
              )}
              <span className={isActive ? 'text-[#e12b72]' : 'text-[#c8a96a]'}>{item.suit}</span>
              <span className="hidden md:inline">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
