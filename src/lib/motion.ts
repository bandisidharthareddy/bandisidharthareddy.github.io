import type { Transition } from 'framer-motion';

/**
 * Shared Motion.dev / Framer Motion design system tokens.
 * Single unified easing curve and disciplined spring physics for 120fps GPU-only motion.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_CRISP: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 32,
  mass: 0.85,
};

export const SPRING_CARD: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.25 as const,
};

export const FADE_UP_TRANSITION: Transition = {
  duration: 0.55,
  ease: EASE_OUT,
};
