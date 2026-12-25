import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Lightbulb } from 'lucide-react';
import { kineticAudio } from '../lib/kineticAudio';

/**
 * ACT 04 // THE UNSEEN HAND (Elan-Nvision Inverse-Transform Dark Room)
 * - Measures pointer and dimensions strictly against the `sticky top-0 h-screen` stage
 *   so 100% of dim vs lit content overlays with 0px offset across the full 155vh dwell.
 * - Features both cursor-following radiant torch illumination and an accessible "Illuminate All" toggle.
 */
export function DarkRoom() {
  const stageRef = useRef<HTMLDivElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);
  const litWallRef = useRef<HTMLDivElement>(null);
  const stillTimerRef = useRef<number>(0);

  const [ignited, setIgnited] = useState(false);
  const [allLit, setAllLit] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const torch = torchRef.current;
    const litWall = litWallRef.current;
    if (!stage || !torch || !litWall) return;

    const radius = 260;
    const pos = {
      x: stage.clientWidth / 2,
      y: stage.clientHeight / 2,
    };

    const syncDimensions = () => {
      litWall.style.width = `${stage.clientWidth}px`;
      litWall.style.height = `${stage.clientHeight}px`;
    };

    const applyTorch = (x: number, y: number) => {
      torch.style.transform = `translate3d(${(x - radius).toFixed(1)}px, ${(y - radius).toFixed(1)}px, 0)`;
      litWall.style.transform = `translate3d(${(-x + radius).toFixed(1)}px, ${(-y + radius).toFixed(1)}px, 0)`;
    };

    syncDimensions();
    applyTorch(pos.x, pos.y);

    const quickX = gsap.quickTo(pos, 'x', {
      duration: 0.2,
      ease: 'power3.out',
      onUpdate: () => applyTorch(pos.x, pos.y),
    });
    const quickY = gsap.quickTo(pos, 'y', {
      duration: 0.2,
      ease: 'power3.out',
      onUpdate: () => applyTorch(pos.x, pos.y),
    });

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      quickX(e.clientX - rect.left);
      quickY(e.clientY - rect.top);

      window.clearTimeout(stillTimerRef.current);
      setIgnited(false);
      stillTimerRef.current = window.setTimeout(() => {
        setIgnited(true);
        kineticAudio.playSpark(0.32);
      }, 1050);
    };

    const onLeave = () => {
      window.clearTimeout(stillTimerRef.current);
      setIgnited(false);
    };

    const onResize = () => {
      syncDimensions();
      pos.x = stage.clientWidth / 2;
      pos.y = stage.clientHeight / 2;
      applyTorch(pos.x, pos.y);
    };

    stage.addEventListener('pointermove', onMove, { passive: true });
    stage.addEventListener('pointerdown', onMove, { passive: true });
    stage.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(stillTimerRef.current);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerdown', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const roomContent = (lit: boolean) => (
    <div className="relative mx-auto flex h-full w-full max-w-[1360px] flex-col justify-between px-6 pb-20 pt-32 sm:px-12 sm:pb-24 sm:pt-36">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="max-w-sm">
          <div className="font-mono-tech text-[10px] tracking-[0.26em] text-[#FF2A85]">
            01 // COMPUTER VISION
          </div>
          <p className="font-accent mt-2 text-2xl italic leading-snug text-[#F2EFE9] sm:text-3xl">
            “Measured in milliseconds, FPS, and explainable compressive stress fields.”
          </p>
        </div>

        <div className="max-w-sm md:ml-auto md:text-right">
          <div className="font-mono-tech text-[10px] tracking-[0.26em] text-[#C8A96A]">
            02 // EXPLAINABLE AI
          </div>
          <p className="font-accent mt-2 text-2xl italic leading-snug text-[#F2EFE9] sm:text-3xl">
            Triangulate GSTR-3B, bank logs &amp; ITR — reason codes beat black-box guesses.
          </p>
        </div>
      </div>

      {/* Center Monumental Ace Emblem */}
      <div className="my-auto flex flex-col items-center text-center">
        <div
          className="font-display text-[7.5rem] leading-none transition-all duration-500 sm:text-[10.5rem]"
          style={{
            color: ignited || allLit ? '#FF2A85' : lit ? '#C8A96A' : 'rgba(200,169,106,0.24)',
            filter:
              ignited || allLit
                ? 'drop-shadow(0 0 42px rgba(255,42,133,0.95))'
                : 'drop-shadow(0 0 22px rgba(200,169,106,0.45))',
          }}
        >
          ♠
        </div>
        <div className="mt-2 font-mono-tech text-[10px] uppercase tracking-[0.34em] text-[#DCD8D0]">
          {allLit ? 'ROOM ILLUMINATED' : ignited ? 'KINETIC CHARGE LOCKED' : 'ENGINEERING PRINCIPLES'}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 pb-6 md:grid-cols-2">
        <div className="max-w-sm">
          <div className="font-mono-tech text-[10px] tracking-[0.26em] text-[#C8A96A]">
            03 // LOCAL-FIRST PRIVACY
          </div>
          <p className="mt-2 font-grotesk text-lg text-[#DCD8D0] sm:text-xl">
            Zero telemetry bloat. Sensitive student and enterprise workflows stay verifiable.
          </p>
        </div>

        <div className="max-w-sm md:ml-auto md:text-right">
          <div className="font-mono-tech text-[10px] tracking-[0.26em] text-[#FF2A85]">
            04 // VERIFIED RIGOR
          </div>
          <p className="mt-2 font-grotesk text-lg text-[#DCD8D0] sm:text-xl">
            CodeChef 1434 (2★ Div 3) · CGPA 9.20 / 10 · Bare-metal robotics firmware.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="darkroom"
      className="relative min-h-[155vh] w-full border-y border-[#C8A96A]/18 bg-[#030204]"
    >
      <div
        ref={stageRef}
        data-cursor={allLit ? undefined : 'TORCH'}
        className="sticky top-0 h-screen min-h-[680px] w-full overflow-hidden"
      >
        {/* Dim ambient base silhouette across full stage */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.075]" aria-hidden="true">
          {roomContent(false)}
        </div>

        {/* Top Bar with Explicit Toggle Button cleared below fixed HUD */}
        <div className="relative z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-20 sm:px-8 sm:pt-24 lg:px-12">
          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.24em] text-[#C8A96A]">
            ACT 04 // Sweep Pointer to Reveal · Hold Still to Ignite
          </div>
          <button
            type="button"
            onClick={() => {
              kineticAudio.playCardFlick(1.05);
              setAllLit((v) => !v);
            }}
            className={`flex items-center gap-2 border px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] transition-colors ${
              allLit
                ? 'border-[#FF2A85] bg-[#FF2A85] font-semibold text-[#07050A]'
                : 'border-[#C8A96A]/45 bg-[#0A080E]/85 text-[#C8A96A] hover:border-[#FF2A85] hover:text-[#F2EFE9]'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>{allLit ? 'Dim Room' : 'Illuminate All'}</span>
          </button>
        </div>

        {/* Inverse-Transform Feathered Torch Mask locked 1:1 to sticky stage */}
        <div
          ref={torchRef}
          className={`pointer-events-none absolute left-0 top-0 z-10 h-[520px] w-[520px] overflow-hidden rounded-full will-change-transform transition-opacity duration-300 ${
            allLit ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0) 76%)',
            maskImage:
              'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0) 76%)',
          }}
          aria-hidden="true"
        >
          {/* Traveling Torch Spotlight Halo moving directly with the beam */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: ignited
                ? 'radial-gradient(circle, rgba(255,42,133,0.34) 0%, rgba(200,169,106,0.16) 42%, rgba(8,5,10,0.88) 76%)'
                : 'radial-gradient(circle, rgba(200,169,106,0.22) 0%, rgba(255,42,133,0.14) 42%, rgba(8,5,10,0.88) 76%)',
            }}
          />

          {/* Lit Wall Layer inverse-translated so typography locks pixel-perfect to dim layer */}
          <div ref={litWallRef} className="relative will-change-transform">
            {roomContent(true)}
          </div>
        </div>

        {/* Full Reveal Layer when user clicks "Illuminate All" */}
        {allLit && (
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(255,42,133,0.16), rgba(200,169,106,0.08) 48%, rgba(5,4,8,0.94) 86%)',
            }}
          >
            {roomContent(true)}
          </div>
        )}
      </div>
    </section>
  );
}
