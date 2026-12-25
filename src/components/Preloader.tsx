import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/profile';
import {
  CARD_BACK_URL,
  DEFAULT_BACKDROP_URL,
  DEFAULT_HERO_URL,
  DEFAULT_PORTRAIT_URL,
} from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { PlayingCardChrome } from './PlayingCardChrome';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Cohesive MCU Gambit Velvet Stage Gate & Collector Curtain Entrance:
 * - Zero opaque idle stripes blocking artwork: both split halves share the deep burgundy-obsidian
 *   velvet vignette, crinkled black silk texture, halftone card-suit wallpaper, and live
 *   kinetic magenta/brass plasma streaks on a `<canvas>` layer.
 * - Flanking 3D collector playing cards (A♠ Monarch & J♠ Macro) tilt smoothly with pointer
 *   parallax while waiting for the visitor to click `OPEN PORTFOLIO`.
 * - Clicking `OPEN PORTFOLIO` ignites the flanking cards in #FF2A85, flashes a center plasma
 *   seam, and parts both stage halves outward to reveal Hero under a volumetric spotlight.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leftHalfRef = useRef<HTMLDivElement>(null);
  const rightHalfRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const cardLockupRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);

  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const exitCalledRef = useRef(false);

  // Dismiss pre-hydration shell cleanly on mount
  useEffect(() => {
    const boot = document.getElementById('boot-shell');
    if (boot) {
      boot.style.opacity = '0';
      boot.style.visibility = 'hidden';
      window.setTimeout(() => boot.remove(), 480);
    }
  }, []);

  // Live kinetic plasma streaks + embers so the stage feels charged while awaiting entry
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const streaks = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 46 + Math.random() * 120,
      speed: 0.65 + Math.random() * 1.65,
      angle: -0.34 + (Math.random() - 0.5) * 0.08,
      magenta: i % 4 !== 0,
      alpha: 0.16 + Math.random() * 0.36,
    }));

    const embers = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -(0.35 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.25,
      r: 1.1 + Math.random() * 1.9,
      magenta: i % 3 !== 0,
      alpha: 0.25 + Math.random() * 0.5,
    }));

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, w, h);

      for (const s of streaks) {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        if (s.x > w + 180 || s.y < -180) {
          s.x = -120 + Math.random() * w * 0.6;
          s.y = h + 60 + Math.random() * 140;
        }
        const x2 = s.x + Math.cos(s.angle) * s.len;
        const y2 = s.y + Math.sin(s.angle) * s.len;
        const g = ctx.createLinearGradient(s.x, s.y, x2, y2);
        if (s.magenta) {
          g.addColorStop(0, 'rgba(255,42,133,0)');
          g.addColorStop(0.75, `rgba(255,42,133,${s.alpha})`);
          g.addColorStop(1, `rgba(255,220,240,${Math.min(0.92, s.alpha * 1.7)})`);
        } else {
          g.addColorStop(0, 'rgba(200,169,106,0)');
          g.addColorStop(1, `rgba(200,169,106,${s.alpha})`);
        }
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = g;
        ctx.lineWidth = s.magenta ? 1.7 : 1.1;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -20) {
          e.y = h + 20;
          e.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = e.magenta
          ? `rgba(255,42,133,${e.alpha})`
          : `rgba(200,169,106,${e.alpha * 0.9})`;
        ctx.fill();
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Gentle pointer parallax depth on the flanking collector playing cards
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lCard = leftCardRef.current;
    const rCard = rightCardRef.current;
    if (!lCard || !rCard) return;

    const lRx = gsap.quickTo(lCard, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const lRy = gsap.quickTo(lCard, 'rotateY', { duration: 0.45, ease: 'power3.out' });
    const rRx = gsap.quickTo(rCard, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const rRy = gsap.quickTo(rCard, 'rotateY', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      lRx(-ny * 14);
      lRy(nx * 16 + 8);
      rRx(-ny * 14);
      rRy(nx * 16 - 8);
    };

    root.addEventListener('pointermove', onMove, { passive: true });
    return () => root.removeEventListener('pointermove', onMove);
  }, []);

  const triggerExit = useCallback(
    (withAudio = false) => {
      if (exitCalledRef.current) return;
      exitCalledRef.current = true;

      if (withAudio) {
        kineticAudio.setEnabled(true);
        kineticAudio.playCardFlick(1.1);
      }

      const root = rootRef.current;
      if (!root) {
        setDone(true);
        onComplete();
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      // Step 1: Charge flanking collector cards magenta & lift center typography
      if (leftCardRef.current && rightCardRef.current) {
        tl.to(
          [leftCardRef.current, rightCardRef.current],
          {
            borderColor: '#FF2A85',
            boxShadow: '0 0 46px rgba(255,42,133,0.8), inset 0 0 22px rgba(255,42,133,0.35)',
            scale: 1.04,
            duration: 0.28,
            ease: 'power2.out',
          },
          0,
        );
      }

      if (gateRef.current) {
        tl.to(gateRef.current, { y: -10, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.04);
      }
      if (cardLockupRef.current) {
        tl.to(cardLockupRef.current, { y: -18, scale: 0.96, opacity: 0, duration: 0.56, ease: 'power3.inOut' }, 0.1);
      }

      // Step 2: Center plasma slice ignites cleanly right before curtains part
      if (seamRef.current) {
        tl.fromTo(
          seamRef.current,
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.32, ease: 'power2.out' },
          0.18,
        ).to(seamRef.current, { opacity: 0, duration: 0.24 }, 0.65);
      }

      if (spotlightRef.current) {
        tl.fromTo(
          spotlightRef.current,
          { opacity: 0, scaleX: 0.6 },
          { opacity: 1, scaleX: 1, duration: 0.55, ease: 'power2.out' },
          0.32,
        );
      }

      // Step 3: Split stage & collector cards sweep symmetrically apart Left & Right into Hero
      if (leftHalfRef.current && rightHalfRef.current) {
        tl.to(leftHalfRef.current, { xPercent: -102, duration: 1.0, ease: 'expo.inOut' }, 0.44).to(
          rightHalfRef.current,
          { xPercent: 102, duration: 1.0, ease: 'expo.inOut' },
          0.44,
        );
      }

      tl.to(root, { opacity: 0, duration: 0.38, ease: 'power2.out' }, 1.15);
    },
    [onComplete],
  );

  // Drive readiness meter across fonts + core textures, then stay locked for click
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      onComplete();
      return;
    }

    let cancelled = false;
    const meter = { value: 0 };

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const fontsPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    const assetsPromise = Promise.all([
      fontsPromise,
      preloadImage(DEFAULT_BACKDROP_URL),
      preloadImage(CARD_BACK_URL),
      preloadImage(DEFAULT_HERO_URL),
      preloadImage(DEFAULT_PORTRAIT_URL),
    ]);

    const tween = gsap.to(meter, {
      value: 86,
      duration: 1.15,
      ease: 'power2.out',
      onUpdate: () => {
        const v = Math.round(meter.value);
        if (counterRef.current) counterRef.current.textContent = `${String(v).padStart(3, '0')}%`;
        if (barRef.current) barRef.current.style.transform = `scaleX(${(meter.value / 100).toFixed(3)})`;
      },
    });

    assetsPromise.then(() => {
      if (cancelled) return;
      tween.kill();
      gsap.to(meter, {
        value: 100,
        duration: 0.48,
        ease: 'power3.out',
        onUpdate: () => {
          const v = Math.round(meter.value);
          if (counterRef.current) counterRef.current.textContent = `${String(v).padStart(3, '0')}%`;
          if (barRef.current) barRef.current.style.transform = `scaleX(${(meter.value / 100).toFixed(3)})`;
        },
        onComplete: () => {
          if (cancelled) return;
          setReady(true);
          requestAnimationFrame(() => enterBtnRef.current?.focus({ preventScroll: true }));
        },
      });
    });

    return () => {
      cancelled = true;
      tween.kill();
    };
  }, [onComplete]);

  if (done) return null;

  const halfBackdrop = (
    <>
      <img
        src={DEFAULT_BACKDROP_URL}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.38]"
        style={{ filter: 'contrast(1.12) brightness(0.8)' }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(85% 68% at 50% 42%, rgba(255,42,133,0.18), rgba(20,7,16,0.78) 54%, #07050A 100%)',
        }}
      />
      <div className="elan-halftone-felt pointer-events-none absolute inset-0 opacity-30" />
      <div className="elan-loader-suits pointer-events-none absolute inset-0 opacity-85" />
    </>
  );

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[#07050A] select-none"
      aria-label="Portfolio stage entrance"
    >
      {/* Left Split Stage Wing (with symmetrical bespoke filigree Card Back framing left flank) */}
      <div
        ref={leftHalfRef}
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-1/2 overflow-hidden will-change-transform"
        style={{ perspective: '1200px' }}
      >
        {halfBackdrop}
        <div
          ref={leftCardRef}
          className="playing-card-shell absolute -left-8 top-1/2 hidden h-[300px] w-[212px] -translate-y-1/2 -rotate-12 overflow-hidden p-3 opacity-88 shadow-[0_30px_70px_rgba(0,0,0,0.92)] lg:left-[8%] lg:block xl:left-[12%]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#C8A96A]/45 bg-[#07050A]">
            <img
              src={CARD_BACK_URL}
              alt="Custom filigree card back"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Right Split Stage Wing (with K♠ brass armillary plate framing right flank) */}
      <div
        ref={rightHalfRef}
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-1/2 overflow-hidden will-change-transform"
        style={{ perspective: '1200px' }}
      >
        {halfBackdrop}
        <div
          ref={rightCardRef}
          className="playing-card-shell absolute -right-8 top-1/2 hidden h-[300px] w-[212px] -translate-y-1/2 rotate-12 overflow-hidden p-7 opacity-88 shadow-[0_30px_70px_rgba(0,0,0,0.92)] lg:right-[8%] lg:block xl:right-[12%]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <PlayingCardChrome rank="K" suit="♠" tone="brass" compact />
          <div className="relative h-full w-full overflow-hidden border border-[#C8A96A]/45 bg-[#07050A]">
            <img
              src={DEFAULT_PORTRAIT_URL}
              alt="King of Spades armillary plate"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Live Ambient Plasma Streaks & Floating Embers Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      />

      {/* Feathered Volumetric Stage Spotlight Cone behind lockup */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 z-20 h-full w-[76%] -translate-x-1/2"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 28%, rgba(0,0,0,0.85) 72%, transparent 100%)',
          maskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 28%, rgba(0,0,0,0.85) 72%, transparent 100%)',
          background:
            'radial-gradient(52% 72% at 50% 30%, rgba(255,42,133,0.19) 0%, rgba(200,169,106,0.08) 44%, transparent 82%)',
        }}
        aria-hidden="true"
      />

      {/* Exit Parting Center Spotlight & Magenta Seam Slice (hidden until exit clicked!) */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-30 opacity-0 will-change-transform"
        style={{
          background:
            'radial-gradient(38% 66% at 50% 45%, rgba(255, 42, 133, 0.3), rgba(200, 169, 106, 0.16) 40%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div
        ref={seamRef}
        className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-[35] w-[3px] -translate-x-1/2 origin-center bg-[#FFF0F6] opacity-0"
        style={{ boxShadow: '0 0 38px #FF2A85, 0 0 14px #FF2A85' }}
        aria-hidden="true"
      />

      {/* 4 Delicate Ornate Brass Corner Filigree Brackets */}
      <svg
        className="pointer-events-none fixed left-4 top-4 z-40 h-12 w-12 text-[#C8A96A]/55 sm:h-16 sm:w-16"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 72V4H72 M4 28L28 4 M16 16h12v12" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="2.2" fill="#FF2A85" />
      </svg>
      <svg
        className="pointer-events-none fixed right-4 top-4 z-40 h-12 w-12 rotate-90 text-[#C8A96A]/55 sm:h-16 sm:w-16"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 72V4H72 M4 28L28 4 M16 16h12v12" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="2.2" fill="#FF2A85" />
      </svg>
      <svg
        className="pointer-events-none fixed bottom-4 left-4 z-40 h-12 w-12 -rotate-90 text-[#C8A96A]/55 sm:h-16 sm:w-16"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 72V4H72 M4 28L28 4 M16 16h12v12" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="2.2" fill="#FF2A85" />
      </svg>
      <svg
        className="pointer-events-none fixed bottom-4 right-4 z-40 h-12 w-12 rotate-180 text-[#C8A96A]/55 sm:h-16 sm:w-16"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M4 72V4H72 M4 28L28 4 M16 16h12v12" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="2.2" fill="#FF2A85" />
      </svg>

      {/* Center Collector Lockup with Atmospheric Frosted Depth */}
      <div
        ref={cardLockupRef}
        className="relative z-40 mx-3 flex max-w-2xl flex-col items-center border border-[#C8A96A]/24 bg-[#08050C]/55 px-5 py-9 text-center shadow-[0_32px_100px_rgba(0,0,0,0.85)] backdrop-blur-md will-change-transform sm:mx-4 sm:px-14 sm:py-14"
        style={{
          clipPath: 'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)',
        }}
      >
        <div className="mb-4 flex items-center gap-3 font-mono-tech text-[10.5px] uppercase tracking-[0.34em] text-[#C8A96A]">
          <span className="text-[#FF2A85]">A♠</span>
          <span>Le Diable Blanc · {PROFILE.location}</span>
          <span className="text-[#FF2A85]">♦</span>
        </div>

        <h1
          className="font-display text-[clamp(2.15rem,7.2vw,6.2rem)] font-extrabold uppercase leading-[0.88] tracking-[0.03em] text-[#F2EFE9]"
          style={{
            textShadow: '0 8px 34px rgba(0, 0, 0, 0.9), 0 0 28px rgba(255, 42, 133, 0.16)',
          }}
        >
          BANDI SIDHARTHA
          <span className="block text-[#FF2A85]">REDDY</span>
        </h1>

        <p className="font-accent mt-3.5 text-base italic text-[#C8A96A] sm:text-lg">
          Computer Vision, Explainable AI &amp; Autonomous Robotics
        </p>

        {/* Hairline brass-to-magenta ScaleX Fuel Meter */}
        <div className="mt-7 flex w-[clamp(210px,28vw,350px)] flex-col items-center">
          <div className="h-[3px] w-full overflow-hidden bg-[#F2EFE9]/16">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#C8A96A] via-[#FF2A85] to-[#FFF0F6]"
              style={{ transform: 'scaleX(0)', boxShadow: '0 0 14px #FF2A85' }}
            />
          </div>
          <div className="mt-2.5 flex w-full items-center justify-between font-mono-tech text-[10px] tracking-[0.24em]">
            <span className="text-[#C8A96A]">CHARGING THE DECK</span>
            <span ref={counterRef} className="font-semibold text-[#F2EFE9]">
              000%
            </span>
          </div>
        </div>

        {/* Open Portfolio Gate — stays poised cleanly until clicked */}
        <div
          ref={gateRef}
          className={`mt-8 flex flex-col items-center transition-all duration-700 ${
            ready ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
        >
          <button
            ref={enterBtnRef}
            onClick={() => triggerExit(true)}
            className="gambit-btn-primary px-8 py-3.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.26em] shadow-[0_0_36px_rgba(255,42,133,0.48)] sm:px-11 sm:py-4 sm:text-xs sm:tracking-[0.3em]"
          >
            <span>Open Portfolio</span>
          </button>
          <div className="mt-3.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#DCD8D0]/65">
            {PROFILE.degree} · CGPA 9.20/10
          </div>
        </div>
      </div>
    </div>
  );
}
