import type { Transition, Variants } from 'motion/react';
export const ease = {
  out: [0.22, 1, 0.36, 1],
  in: [0.4, 0, 1, 1],
} as const;
export const duration = { quick: 0.16, base: 0.28, slow: 0.42 } as const;
export const move: Record<'quick' | 'base' | 'slow' | 'leave' | 'land' | 'glide', Transition> = {
  quick: { duration: duration.quick, ease: ease.out },
  base: { duration: duration.base, ease: ease.out },
  slow: { duration: duration.slow, ease: ease.out },
  leave: { duration: duration.quick, ease: ease.in },
  land: { duration: 0.38, ease: [0.32, 0.72, 0, 1] },
  glide: { type: 'spring', stiffness: 460, damping: 38, mass: 0.7 },
};
export const unroll: Variants = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: duration.base, ease: ease.out } },
  shown: { clipPath: 'inset(0% 0% -20% 0%)', transition: { ...move.slow, delayChildren: 0.05, staggerChildren: 0.028 } },
};
export const rise: Variants = {
  hidden: { opacity: 0, y: 12, transition: move.leave },
  shown: { opacity: 1, y: 0, transition: move.base },
};
export const fade: Variants = {
  hidden: { opacity: 0, transition: move.leave },
  shown: { opacity: 1, transition: move.quick },
};
export const onceInView = { once: true, margin: '0px 0px -12% 0px' } as const;
export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09 } },
};
export const words: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.055 } },
};
export const word: Variants = {
  hidden: { opacity: 0, y: '0.45em' },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.out } },
};
export const lift: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.out } },
};
export const settle: Variants = {
  hidden: { opacity: 0, scale: 0.93 },
  shown: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: ease.out } },
};
export const rule: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.8, ease: ease.out } },
};
export const numeral: Variants = {
  hidden: { opacity: 0, y: 18, rotate: -10 },
  shown: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 210, damping: 17 } },
};
export const sketch: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 0.9, ease: ease.out }, opacity: { duration: 0.1 } } },
};
export const sheetIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: ease.out } },
};
export const details: Variants = {
  hidden: {},
  shown: { transition: { delayChildren: 0.16, staggerChildren: 0.05 } },
};
export const flight: Transition = { type: 'spring', stiffness: 230, damping: 27, mass: 0.9 };