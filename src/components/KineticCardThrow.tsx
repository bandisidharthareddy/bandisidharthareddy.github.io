import { useEffect, useRef } from 'react';
import { kineticAudio } from '../lib/kineticAudio';

interface ThrownCard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  flipPhase: number;
  vFlip: number;
  life: number;
  maxLife: number;
  rank: string;
  suit: string;
  hot: boolean;
}

const RANKS = ['A', 'K', 'Q', 'J', '10', '9'];
const SUITS = ['♠', '♦', '♣', '♥'];

/**
 * Polished Void Click-to-Throw Physics:
 * Clicking any open canvas background area flings a crisp 3D-fluttering rounded
 * Gambit playing card with tarnished brass pinstripe and magenta trail (never triggers
 * over buttons, links, deck controls, or interactive project cards).
 */
export function KineticCardThrow() {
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

    const cards: ThrownCard[] = [];

    const onDoubleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest?.(
          'button, a, input, textarea, [role="button"], [role="dialog"], nav, aside, .playing-card-shell',
        )
      ) {
        return;
      }

      if (cards.length > 28) cards.shift();
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.25;
      const speed = 7.5 + Math.random() * 5.5;
      cards.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: (Math.random() - 0.5) * 0.6,
        vrot: (Math.random() > 0.5 ? 1 : -1) * (0.14 + Math.random() * 0.12),
        flipPhase: Math.random() * Math.PI,
        vFlip: 0.18 + Math.random() * 0.1,
        life: 0,
        maxLife: 54,
        rank: RANKS[Math.floor(Math.random() * RANKS.length)],
        suit: SUITS[Math.floor(Math.random() * SUITS.length)],
        hot: Math.random() > 0.35,
      });
      kineticAudio.playCardFlick(1.12);
    };

    window.addEventListener('dblclick', onDoubleClick, { passive: true });

    let rafId = 0;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = cards.length - 1; i >= 0; i--) {
        const c = cards[i];
        c.life += 1;
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.28;
        c.rot += c.vrot;
        c.flipPhase += c.vFlip;

        const alpha = Math.max(0, 1 - Math.pow(c.life / c.maxLife, 1.8));
        if (alpha <= 0) {
          cards.splice(i, 1);
          continue;
        }

        // Subtle kinetic ribbon trail
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(c.x - c.vx * 4.5, c.y - c.vy * 4.5);
        ctx.strokeStyle = c.hot
          ? `rgba(255,42,133,${(alpha * 0.55).toFixed(3)})`
          : `rgba(200,169,106,${(alpha * 0.48).toFixed(3)})`;
        ctx.lineWidth = 3 * alpha;
        ctx.lineCap = 'round';
        ctx.stroke();

        // 3D-fluttering rounded playing card
        const flipScaleX = Math.max(0.16, Math.abs(Math.cos(c.flipPhase)));
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(flipScaleX, 1);
        ctx.globalAlpha = alpha;

        ctx.fillStyle = '#0F0A14';
        ctx.strokeStyle = c.hot ? '#FF2A85' : '#C8A96A';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = c.hot ? '#FF2A85' : '#C8A96A';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.roundRect(-16, -23, 32, 46, 4);
        ctx.fill();
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(200, 169, 106, 0.45)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(-13, -20, 26, 40);

        ctx.fillStyle = '#F2EFE9';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${c.rank}${c.suit}`, 0, 1);
        ctx.restore();
      }
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('dblclick', onDoubleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9993]"
      aria-hidden="true"
    />
  );
}
