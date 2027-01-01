import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { PROFILE } from '../data/profile';
import {
  CARD_BACK_URL,
  DEFAULT_BACKDROP_URL,
  DEFAULT_HERO_URL,
  DEFAULT_PORTRAIT_URL,
} from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { EASE_OUT, SPRING_CARD } from '../lib/motion';
import { PlayingCardChrome } from './PlayingCardChrome';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Unslopped, calm Gambit Velvet Stage Gate powered by Motion.dev (framer-motion):
 * - Zero looping plasma particle canvas or neon shadows.
 * - Flanking custom card back & K♠ armillary card respond to smooth spring pointer parallax.
 * - Clicking "Open portfolio" parts both backdrop halves cleanly under EASE_OUT.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const enterBtnRef = useRef<HTMLButtonElement>(null);

  // Smooth spring parallax on flanking collector cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRx = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const cardRy = useSpring(mouseX, { stiffness: 180, damping: 24 });

  useEffect(() => {
    const boot = document.getElementById('boot-shell');
    if (boot) {
      boot.style.opacity = '0';
      boot.style.visibility = 'hidden';
      window.setTimeout(() => boot.remove(), 450);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      onComplete();
      return;
    }

    let cancelled = false;
    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 88));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const fontsPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([
      fontsPromise,
      preloadImage(DEFAULT_BACKDROP_URL),
      preloadImage(CARD_BACK_URL),
      preloadImage(DEFAULT_HERO_URL),
      preloadImage(DEFAULT_PORTRAIT_URL),
    ]).then(() => {
      if (cancelled) return;
      cancelAnimationFrame(rafId);
      setProgress(100);
      setReady(true);
      requestAnimationFrame(() => enterBtnRef.current?.focus({ preventScroll: true }));
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  const handleEnter = useCallback(() => {
    if (exiting || done) return;
    setExiting(true);
    kineticAudio.setEnabled(true);
    kineticAudio.playCardFlick(1.1);
    window.setTimeout(() => {
      setDone(true);
      onComplete();
    }, 820);
  }, [done, exiting, onComplete]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
    const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    mouseX.set(nx * 14);
    mouseY.set(-ny * 10);
  };

  if (done) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preloader-stage"
        onPointerMove={handlePointerMove}
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.45, delay: exiting ? 0.36 : 0, ease: EASE_OUT }}
        className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#09090b] select-none"
        aria-label="Portfolio stage entrance"
      >
        {/* Left & Right Split Backdrop Wings */}
        <motion.div
          animate={{ x: exiting ? '-102%' : '0%' }}
          transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#09090b]"
        >
          <img
            src={DEFAULT_BACKDROP_URL}
            alt=""
            className="h-full w-full object-cover opacity-[0.34]"
          />
          <div className="absolute inset-0 bg-[#09090b]/55" />
          <motion.div
            style={{ rotateX: cardRx, rotateY: cardRy, perspective: 1200 }}
            initial={{ opacity: 0, x: -32, rotate: -12 }}
            animate={{ opacity: 0.9, x: 0, rotate: -10 }}
            transition={{ ...SPRING_CARD, delay: 0.15 }}
            className="playing-card-shell absolute left-[10%] top-1/2 hidden h-[300px] w-[212px] -translate-y-1/2 overflow-hidden p-3 lg:block"
          >
            <div className="h-full w-full overflow-hidden rounded-xl border border-[#c8a96a]/30 bg-[#09090b]">
              <img src={CARD_BACK_URL} alt="Collector card back" className="h-full w-full object-cover" />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ x: exiting ? '102%' : '0%' }}
          transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT }}
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#09090b]"
        >
          <img
            src={DEFAULT_BACKDROP_URL}
            alt=""
            className="h-full w-full object-cover opacity-[0.34]"
          />
          <div className="absolute inset-0 bg-[#09090b]/55" />
          <motion.div
            style={{ rotateX: cardRx, rotateY: cardRy, perspective: 1200 }}
            initial={{ opacity: 0, x: 32, rotate: 12 }}
            animate={{ opacity: 0.9, x: 0, rotate: 10 }}
            transition={{ ...SPRING_CARD, delay: 0.22 }}
            className="playing-card-shell absolute right-[10%] top-1/2 hidden h-[300px] w-[212px] -translate-y-1/2 overflow-hidden p-6 lg:block"
          >
            <PlayingCardChrome rank="K" suit="♠" tone="brass" compact />
            <div className="h-full w-full overflow-hidden rounded-lg border border-[#c8a96a]/30 bg-[#09090b]">
              <img
                src={DEFAULT_PORTRAIT_URL}
                alt="King of Spades armillary plate"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Center Lockup Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: exiting ? 0 : 1, y: exiting ? -16 : 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="relative z-20 mx-4 flex w-full max-w-xl flex-col items-center rounded-2xl border border-[#f2efe9]/10 bg-[#121116]/88 px-6 py-10 text-center backdrop-blur-xl sm:px-12 sm:py-12"
        >
          <div className="mb-4 font-mono-tech text-xs text-[#c8a96a]">
            {PROFILE.location}
          </div>

          <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[0.95] text-[#f2efe9]">
            Bandi Sidhartha Reddy
          </h1>

          <p className="mt-3 text-sm text-[#b9b4ab] sm:text-base">
            Computer vision, explainable AI, and robotics engineering
          </p>

          {/* Clean progress bar */}
          <div className="mt-8 flex w-full max-w-xs flex-col gap-2">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-[#f2efe9]/10">
              <motion.div
                className="h-full origin-left bg-[#c8a96a]"
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              />
            </div>
            <div className="flex items-center justify-between font-mono-tech text-xs text-[#847f77]">
              <span>Loading deck</span>
              <span>{progress}%</span>
            </div>
          </div>

          {/* Enter button */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 8 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <motion.button
              ref={enterBtnRef}
              onClick={handleEnter}
              disabled={!ready}
              whileTap={{ scale: 0.97 }}
              className="gambit-btn-primary px-8 py-3 font-mono-tech text-xs disabled:pointer-events-none"
            >
              Open portfolio
            </motion.button>
            <span className="font-mono-tech text-xs text-[#847f77]">
              {PROFILE.degree} · CGPA 9.20
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
