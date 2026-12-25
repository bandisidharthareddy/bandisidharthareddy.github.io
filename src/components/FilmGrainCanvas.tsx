import { useEffect, useRef } from 'react';

/**
 * Genuine high-resolution 35mm Kodak Vision3 style film grain engine.
 * Pre-renders a crisp 512x512 organic luminance grain tile once, then
 * shifts crop offsets at ~16fps cinema cadence for authentic analog texture
 * with near-zero CPU/GPU overhead and zero readability muddiness.
 */
export function FilmGrainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-bake 512x512 organic grain tile
    const tile = document.createElement('canvas');
    tile.width = 512;
    tile.height = 512;
    const tCtx = tile.getContext('2d')!;
    const img = tCtx.createImageData(512, 512);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      // Slightly normal-ish distribution for softer analog halide grain
      const n = ((Math.random() + Math.random()) * 0.5) * 255;
      d[i] = n;
      d[i + 1] = n * 0.98;
      d[i + 2] = n * 0.96;
      d[i + 3] = 255;
    }
    tCtx.putImageData(img, 0, 0);

    let pattern: CanvasPattern | null = ctx.createPattern(tile, 'repeat');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      pattern = ctx.createPattern(tile, 'repeat');
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastDraw = 0;
    const FRAME_MS = 64; // ~15.6fps cinema grain cadence

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      if (!pattern) return;

      const ox = Math.floor(Math.random() * 512);
      const oy = Math.floor(Math.random() * 512);

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(-ox, -oy);
      ctx.fillStyle = pattern;
      ctx.fillRect(ox, oy, canvas.width, canvas.height);
      ctx.restore();
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9988] opacity-[0.068]"
        style={{ mixBlendMode: 'overlay' }}
        aria-hidden="true"
      />
      {/* Subtle 35mm anamorphic vignette & warm/magenta edge halation */}
      <div
        className="pointer-events-none fixed inset-0 z-[9987]"
        style={{
          background:
            'radial-gradient(ellipse 85% 78% at 50% 48%, transparent 52%, rgba(5, 3, 7, 0.56) 86%, rgba(3, 2, 5, 0.85) 100%)',
        }}
        aria-hidden="true"
      />
    </>
  );
}
