import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'hover' | 'drag' | 'torch';

/**
 * Elan-Nvision-inspired Kinetic Precision Cursor:
 * - Zero text badges covering button labels!
 * - Native cursor stays enabled so pointing is always 100% reliable.
 * - Center 5px bone dot tracks instantly; 32px outer hairline brass ring follows
 *   with exponential frame-rate-independent smoothing.
 * - Hovering interactive targets rotates the ring 45deg into a crisp crimson/gold diamond.
 * - Hovering 3D drag/inspect zones reveals minimal flanking < > chevrons.
 * - Entering The Dark Room hides the ring cleanly so the spotlight acts as the cursor.
 */
export function KineticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return;
    if (!enabled) {
      setEnabled(true);
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;

      const target = e.target as HTMLElement | null;
      const reactive = target?.closest?.('.hairline-reactive') as HTMLElement | null;
      if (reactive) {
        const r = reactive.getBoundingClientRect();
        reactive.style.setProperty('--lx', `${tx - r.left}px`);
        reactive.style.setProperty('--ly', `${ty - r.top}px`);
      }

      const torchZone = target?.closest?.('[data-cursor="TORCH"]');
      const dragZone = target?.closest?.('[data-cursor="DRAG"]');
      const interactive = target?.closest?.('a, button, [role="button"], [data-cursor]');

      let nextMode: CursorMode = 'default';
      if (torchZone) nextMode = 'torch';
      else if (dragZone) nextMode = 'drag';
      else if (interactive) nextMode = 'hover';
      setMode((prev) => (prev === nextMode ? prev : nextMode));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (deltaMs || 16.6) / 1000));
      const ease = 1 - Math.exp(-19 * dt);
      rx += (tx - rx) * ease;
      ry += (ty - ry) * ease;
      if (Math.abs(tx - rx) < 0.05 && Math.abs(ty - ry) < 0.05) {
        rx = tx;
        ry = ty;
      }
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHover = mode === 'hover';
  const isDrag = mode === 'drag';
  const isTorch = mode === 'torch';

  return (
    <>
      {/* 5px Center Precision Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#FFF5E4] opacity-0 transition-opacity duration-200 will-change-transform"
        style={{
          boxShadow: '0 0 10px rgba(255, 42, 133, 0.85)',
          opacity: isTorch ? 0 : undefined,
        }}
        aria-hidden="true"
      />

      {/* 34px Morphing Brass/Magenta Outer Ring -> Rotated Diamond on Hover */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex h-9 w-9 items-center justify-center opacity-0 transition-opacity duration-200 will-change-transform"
        style={{ opacity: isTorch ? 0 : undefined }}
        aria-hidden="true"
      >
        <div
          className="flex h-full w-full items-center justify-center transition-all duration-200 ease-out"
          style={{
            border: `1.25px solid ${isHover || isDrag ? '#FF2A85' : 'rgba(200, 169, 106, 0.72)'}`,
            borderRadius: isHover ? '5px' : '999px',
            transform: `scale(${pressed ? 0.82 : isHover ? 0.66 : isDrag ? 1.18 : 1}) rotate(${isHover ? 45 : 0}deg)`,
            boxShadow: isHover ? '0 0 16px rgba(255, 42, 133, 0.5)' : 'none',
            backgroundColor: isHover ? 'rgba(255, 42, 133, 0.08)' : 'transparent',
          }}
        />
        {isDrag && (
          <div className="absolute inset-0 flex items-center justify-between px-0.5 font-mono-tech text-[10px] font-bold text-[#F2EFE9]">
            <span className="-translate-x-2">‹</span>
            <span className="translate-x-2">›</span>
          </div>
        )}
      </div>
    </>
  );
}
