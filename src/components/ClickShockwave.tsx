import { useEffect, useRef } from 'react';
import { kineticAudio } from '../lib/kineticAudio';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface Ring {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Global click-to-charge shockwave & spark detonation canvas.
 * Clicking anywhere triggers an expanding kinetic magenta ring + spark burst.
 */
export function ClickShockwave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const sparks: Spark[] = [];
    const rings: Ring[] = [];
    const colors = ['#FF2A85', '#FF6FB1', '#F2EFE9', '#C8A96A'];

    const spawnBurst = (x: number, y: number) => {
      rings.push({ x, y, radius: 6, maxRadius: 96, alpha: 0.9 });
      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
        const speed = 2.4 + Math.random() * 6.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 24 + Math.random() * 20,
          size: 1.4 + Math.random() * 2.2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      kineticAudio.playSpark(0.32);
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const isUi = Boolean(target?.closest?.('button, a, input, [role="button"], [role="dialog"]'));
      if (isUi) {
        rings.push({ x: e.clientX, y: e.clientY, radius: 4, maxRadius: 42, alpha: 0.48 });
        return;
      }
      spawnBurst(e.clientX, e.clientY);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.radius += (r.maxRadius - r.radius) * 0.14;
        r.alpha *= 0.89;
        if (r.alpha < 0.02) {
          rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 42, 133, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.93;
        s.vy *= 0.93;
        s.vy += 0.06;

        const t = 1 - s.life / s.maxLife;
        if (t <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = t;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size * t;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9992]"
      aria-hidden="true"
    />
  );
}
