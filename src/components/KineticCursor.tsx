import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'hover' | 'torch';

/**
 * Minimal, GPU-accelerated Motion.dev cursor follower (pointer-fine desktop only).
 * Replaces GSAP ticker loop with crisp useMotionValue + useSpring physics.
 */
export function KineticCursor() {
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-cursor="TORCH"]')) setMode('torch');
      else if (target?.closest?.('a, button, [role="button"]')) setMode('hover');
      else setMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isHover = mode === 'hover';
  const isTorch = mode === 'torch';

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9998] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{ x: ringX, y: ringY }}
      animate={{
        opacity: visible && !isTorch ? 1 : 0,
        scale: isHover ? 0.65 : 1,
        rotate: isHover ? 45 : 0,
      }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div
        className={`h-7 w-7 border transition-[border-color,border-radius] duration-150 ${
          isHover
            ? 'rounded-sm border-[#e12b72]'
            : 'rounded-full border-[#c8a96a]/55'
        }`}
      />
    </motion.div>
  );
}
