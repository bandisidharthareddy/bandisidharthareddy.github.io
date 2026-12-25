import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';

/**
 * EFFECT #7 — Scroll-Velocity Chromatic Edge Flares reacting physically
 * to Lenis scroll velocity (faster scroll = hotter kinetic magenta rim!).
 */
export function ScrollVelocityEdge({ velocityRef }: { velocityRef: MutableRefObject<number> }) {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let smooth = 0;
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const target = Math.min(1, Math.abs(velocityRef.current || 0) / 38);
      smooth += (target - smooth) * 0.14;
      const op = (smooth * 0.85).toFixed(3);
      if (leftRef.current) leftRef.current.style.opacity = op;
      if (rightRef.current) rightRef.current.style.opacity = op;
    };
    tick();
    return () => cancelAnimationFrame(rafId);
  }, [velocityRef]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[140]" aria-hidden="true">
      <div
        ref={leftRef}
        className="absolute bottom-0 left-0 top-0 w-10 opacity-0"
        style={{ background: 'linear-gradient(90deg, rgba(255,42,133,0.42), transparent)' }}
      />
      <div
        ref={rightRef}
        className="absolute bottom-0 right-0 top-0 w-10 opacity-0"
        style={{ background: 'linear-gradient(270deg, rgba(200,169,106,0.34), transparent)' }}
      />
    </div>
  );
}
