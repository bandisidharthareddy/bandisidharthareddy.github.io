import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { kineticAudio } from '../lib/kineticAudio';
import { ScrambleText } from './ScrambleText';

interface NavbarProps {
  onNavigate: (id: string) => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', suit: '♠', idx: '01' },
  { id: 'about', label: 'About', suit: '♦', idx: '02' },
  { id: 'work', label: 'Projects', suit: '♣', idx: '03' },
  { id: 'experience', label: 'Experience', suit: '♥', idx: '04' },
  { id: 'contact', label: 'Contact', suit: 'A', idx: '05' },
];

/**
 * Uncluttered, Production Gambit HUD & Floating Dock:
 * - Top-Left: Return-to-top callsign.
 * - Top-Right: Live section readout + optional SFX audio toggle.
 * - Bottom-Center: Floating navigation dock with readable section labels.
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

  const p = scrollPct * 100;
  const topW = Math.min(100, (p / 25) * 100);
  const rightH = Math.min(100, Math.max(0, ((p - 25) / 25) * 100));
  const bottomW = Math.min(100, Math.max(0, ((p - 50) / 25) * 100));
  const leftH = Math.min(100, Math.max(0, ((p - 75) / 25) * 100));

  return (
    <>
      {/* Live Scroll Progress Perimeter Frame */}
      <div className="pointer-events-none fixed inset-0 z-[150]" aria-hidden="true">
        <div
          className="absolute left-0 top-0 h-[2px] bg-[#FF2A85] shadow-[0_0_12px_#FF2A85]"
          style={{ width: `${topW}%` }}
        />
        <div
          className="absolute right-0 top-0 w-[2px] bg-[#FF2A85] shadow-[0_0_12px_#FF2A85]"
          style={{ height: `${rightH}%` }}
        />
        <div
          className="absolute bottom-0 right-0 h-[2px] bg-[#FF2A85] shadow-[0_0_12px_#FF2A85]"
          style={{ width: `${bottomW}%` }}
        />
        <div
          className="absolute bottom-0 left-0 w-[2px] bg-[#FF2A85] shadow-[0_0_12px_#FF2A85]"
          style={{ height: `${leftH}%` }}
        />
      </div>

      {/* Top-Left Return-to-Home Callsign */}
      <button
        onClick={() => {
          kineticAudio.playCardFlick(1.1);
          onNavigate('hero');
        }}
        title="Scroll back to top"
        className="group fixed left-3 top-3 z-[120] flex items-center gap-2.5 border border-[#C8A96A]/35 bg-[#0A080E]/75 px-3 py-1.5 backdrop-blur-xl transition-colors hover:border-[#FF2A85] sm:left-7 sm:top-6 sm:gap-3 sm:px-3.5 sm:py-2"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)' }}
      >
        <span className="font-display text-lg font-extrabold leading-none text-[#F2EFE9]">
          A<span className="ml-0.5 text-[#FF2A85]">♠</span>
        </span>
        <span className="h-4 w-px bg-[#C8A96A]/35" />
        <span className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#DCD8D0]">
          <ScrambleText text={PROFILE.monogram} />
          <span className="hidden text-[#C8A96A] sm:inline"> · TOP ↑</span>
        </span>
      </button>

      {/* Top-Right Section Telemetry & Audio Toggle */}
      <div className="fixed right-3 top-3 z-[120] flex items-center gap-2 sm:right-7 sm:top-6">
        <div
          className="hidden items-center gap-2.5 border border-[#C8A96A]/28 bg-[#0A080E]/75 px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] backdrop-blur-xl sm:flex"
          style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)' }}
        >
          <span className="text-[#FF2A85]">{activeItem.suit}</span>
          <span className="uppercase text-[#F2EFE9]">{activeItem.label}</span>
          <span className="h-3 w-px bg-[#F2EFE9]/20" />
          <span className="w-8 text-right text-[#C8A96A]">{Math.round(scrollPct * 100)}%</span>
        </div>

        <button
          onClick={onToggleSfx}
          title={sfxEnabled ? 'Mute synthesized audio cues' : 'Enable subtle card & charge SFX'}
          className={`flex items-center gap-1.5 border px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] backdrop-blur-xl transition-colors ${
            sfxEnabled
              ? 'border-[#FF2A85]/70 bg-[#FF2A85]/16 text-[#F2EFE9]'
              : 'border-[#C8A96A]/32 bg-[#0A080E]/75 text-[#DCD8D0]/75 hover:border-[#C8A96A] hover:text-[#F2EFE9]'
          }`}
          style={{ clipPath: 'polygon(6px 0, 100% 0, 100% 100%, 0 100%, 0 6px)' }}
        >
          {sfxEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#FF2A85]" /> : <VolumeX className="h-3.5 w-3.5 text-[#C8A96A]" />}
          <span className="hidden md:inline">{sfxEnabled ? 'SFX On' : 'SFX Off'}</span>
        </button>
      </div>

      {/* Bottom-Center Navigation Dock */}
      <nav
        aria-label="Primary navigation dock"
        className="fixed bottom-3.5 left-1/2 z-[130] flex -translate-x-1/2 items-center gap-0.5 border border-[#C8A96A]/38 bg-[#0A080E]/88 px-4 py-1 shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_24px_rgba(255,42,133,0.12)] backdrop-blur-2xl sm:bottom-5 sm:px-5"
        style={{ clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)' }}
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
              className={`relative flex items-center gap-1.5 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors sm:px-3.5 sm:py-1.5 sm:text-[10px] ${
                isActive ? 'text-[#07050A] font-semibold' : 'text-[#DCD8D0]/82 hover:text-[#F2EFE9]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 bg-[#FF2A85] shadow-[0_0_18px_rgba(255,42,133,0.6)]"
                  style={{ clipPath: 'polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)' }}
                />
              )}
              <span className={isActive ? 'text-[#07050A]' : 'text-[#C8A96A]'}>{item.suit}</span>
              <span className="hidden md:inline">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
