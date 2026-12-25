import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { CARD_BACK_URL, DEFAULT_BACKDROP_URL } from '../lib/defaultAssets';

interface AmbientWorldProps {
  velocityRef: MutableRefObject<number>;
  scrollProgressRef: MutableRefObject<number>;
}

/**
 * Authentic MCU Gambit Atmospheric Engine (zero generic space starfields!):
 * - Layer 1: Real crinkled black silk + ornate Bicycle card-back texture
 * - Layer 2: Kinetic plasma energy streaks & sharp diagonally hurled embers
 *   (fast white-hot cores with neon rose-magenta #FF2A85 tails — Gambit's actual kinetic signature!)
 * - Layer 3: Tumbling dark obsidian playing-card silhouettes drifting in parallax depth
 * - Layer 4: Live branching electric charge arcs following fast pointer sweeps
 * - Layer 5: Razor-thin tarnished brass registration corners
 */
export function AmbientWorld({ velocityRef, scrollProgressRef }: AmbientWorldProps) {
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = fxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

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

    // Kinetic stretched plasma streaks (NOT round space stars!)
    interface Streak {
      x: number;
      y: number;
      len: number;
      speed: number;
      angle: number;
      hue: 'magenta' | 'amber' | 'white';
      alpha: number;
    }

    const streaks: Streak[] = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 42 + Math.random() * 140,
      speed: 0.7 + Math.random() * 2.4,
      angle: -0.32 + (Math.random() - 0.5) * 0.08, // diagonal Gambit throw angle
      hue: i % 5 === 0 ? 'amber' : i % 3 === 0 ? 'white' : 'magenta',
      alpha: 0.14 + Math.random() * 0.34,
    }));

    // Subtle tumbling obsidian playing-card silhouettes in background depth
    interface CardGhost {
      x: number;
      y: number;
      w: number;
      rot: number;
      vrot: number;
      vx: number;
      vy: number;
      alpha: number;
      charged: boolean;
    }

    const ghosts: CardGhost[] = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      w: 38 + Math.random() * 48,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.006,
      vx: 0.22 + Math.random() * 0.38,
      vy: -0.12 + Math.random() * 0.24,
      alpha: 0.04 + Math.random() * 0.055,
      charged: i % 3 === 0,
    }));

    // Branching kinetic lightning bolts trailing pointer
    interface Bolt {
      pts: Array<{ x: number; y: number }>;
      life: number;
      maxLife: number;
    }
    const bolts: Bolt[] = [];
    let lastPx = 0;
    let lastPy = 0;

    const spawnBolt = (x1: number, y1: number, x2: number, y2: number) => {
      const pts = [{ x: x1, y: y1 }];
      const segs = 6;
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        pts.push({
          x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 30,
          y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 30,
        });
      }
      pts.push({ x: x2, y: y2 });
      bolts.push({ pts, life: 0, maxLife: 11 });
    };

    const onMove = (e: PointerEvent) => {
      const d = Math.hypot(e.clientX - lastPx, e.clientY - lastPy);
      if (lastPx > 0 && d > 68 && Math.random() < 0.42) {
        spawnBolt(lastPx, lastPy, e.clientX, e.clientY);
      }
      lastPx = e.clientX;
      lastPy = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, w, h);

      const scrollBoost = Math.min(Math.abs(velocityRef.current || 0) * 0.14, 4.5);
      const scrollDrift = (scrollProgressRef.current || 0) * 0.35;

      // 1. Tumbling charged playing-card silhouettes
      ghosts.forEach((g) => {
        g.x += g.vx + scrollBoost * 0.35;
        g.y += g.vy;
        g.rot += g.vrot;
        if (g.x > w + 120) g.x = -120;
        if (g.y < -120) g.y = h + 120;
        if (g.y > h + 120) g.y = -120;

        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rot);
        const ch = g.w * 1.42;
        ctx.strokeStyle = g.charged
          ? `rgba(255, 42, 133, ${(g.alpha * 1.8).toFixed(3)})`
          : `rgba(200, 169, 106, ${g.alpha.toFixed(3)})`;
        ctx.lineWidth = g.charged ? 1.4 : 1;
        ctx.fillStyle = `rgba(12, 8, 16, ${(g.alpha * 1.2).toFixed(3)})`;
        ctx.fillRect(-g.w / 2, -ch / 2, g.w, ch);
        ctx.strokeRect(-g.w / 2, -ch / 2, g.w, ch);
        if (g.charged) {
          ctx.shadowColor = '#FF2A85';
          ctx.shadowBlur = 14;
          ctx.strokeRect(-g.w / 2 + 4, -ch / 2 + 4, g.w - 8, ch - 8);
        }
        ctx.restore();
      });

      // 2. Diagonal kinetic plasma energy streaks (white-hot core + magenta glow)
      streaks.forEach((s) => {
        const vx = Math.cos(s.angle - scrollDrift * 0.1) * (s.speed + scrollBoost * 1.1);
        const vy = Math.sin(s.angle - scrollDrift * 0.1) * (s.speed + scrollBoost * 1.1);
        s.x += vx;
        s.y += vy;
        if (s.x > w + 200 || s.y < -200) {
          s.x = -140 + Math.random() * w * 0.5;
          s.y = h + 80 + Math.random() * 160;
        }

        const x2 = s.x + Math.cos(s.angle) * (s.len + scrollBoost * 24);
        const y2 = s.y + Math.sin(s.angle) * (s.len + scrollBoost * 24);

        const grad = ctx.createLinearGradient(s.x, s.y, x2, y2);
        if (s.hue === 'magenta') {
          grad.addColorStop(0, 'rgba(255,42,133,0)');
          grad.addColorStop(0.75, `rgba(255,42,133,${s.alpha})`);
          grad.addColorStop(1, `rgba(255,215,235,${Math.min(0.95, s.alpha * 1.8)})`);
        } else if (s.hue === 'amber') {
          grad.addColorStop(0, 'rgba(200,169,106,0)');
          grad.addColorStop(1, `rgba(200,169,106,${s.alpha})`);
        } else {
          grad.addColorStop(0, 'rgba(242,239,233,0)');
          grad.addColorStop(1, `rgba(255,42,133,${s.alpha * 0.9})`);
        }

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.hue === 'magenta' ? 1.8 : 1.1;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // 3. Branching kinetic lightning arcs along pointer movement
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        b.life += 1;
        const a = Math.max(0, 1 - b.life / b.maxLife);
        if (a <= 0) {
          bolts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        b.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.strokeStyle = `rgba(255,42,133,${(a * 0.85).toFixed(3)})`;
        ctx.lineWidth = 3.4 * a;
        ctx.shadowColor = '#FF2A85';
        ctx.shadowBlur = 16;
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,245,250,${(a * 0.95).toFixed(3)})`;
        ctx.lineWidth = 1.0 * a;
        ctx.stroke();
        ctx.restore();
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [velocityRef, scrollProgressRef]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08060A]" aria-hidden="true">
      {/* Custom Obsidian Slate + Velvet Backdrop & Ornate Card-Back Filigree Wash */}
      <img
        src={DEFAULT_BACKDROP_URL}
        alt=""
        className="h-full w-full object-cover opacity-[0.42]"
        style={{ filter: 'contrast(1.1) brightness(0.84)' }}
      />
      <img
        src={CARD_BACK_URL}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.045] mix-blend-screen"
        style={{ filter: 'contrast(1.2)' }}
      />

      {/* New Orleans moody tungsten amber + kinetic magenta atmospheric lighting pools */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 80% 34%, rgba(255,42,133,0.22), transparent 62%), radial-gradient(ellipse 50% 44% at 14% 72%, rgba(200,169,106,0.12), transparent 60%), linear-gradient(180deg, rgba(6,4,9,0.52) 0%, rgba(10,6,14,0.38) 50%, rgba(6,4,9,0.78) 100%)',
        }}
      />

      {/* Kinetic energy streaks, tumbling cards & live pointer lightning */}
      <canvas ref={fxCanvasRef} className="absolute inset-0" />

      {/* Subtle brass deck-box registration corners */}
      <div className="absolute inset-5 hidden border border-[#C8A96A]/[0.08] sm:block">
        <span className="absolute -left-px -top-px h-5 w-5 border-l border-t border-[#C8A96A]/50" />
        <span className="absolute -right-px -top-px h-5 w-5 border-r border-t border-[#C8A96A]/50" />
        <span className="absolute -bottom-px -left-px h-5 w-5 border-b border-l border-[#C8A96A]/50" />
        <span className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-[#C8A96A]/50" />
      </div>
    </div>
  );
}
