/**
 * Centralized motion tokens — single source of truth for all JS/GSAP animations.
 * Adjust durations, easings, or travel distances here to re-tune the entire site.
 *
 * Mirror values in `src/styles/motion.css` for CSS transitions.
 */
export const motion = {
  duration: {
    instant: 0.15,
    fast: 0.24,
    normal: 0.4,
    slow: 0.68,
    narrative: 0.95,
    preloaderMin: 0.55,
    preloaderMax: 1.05,
  },

  ease: {
    standard: 'power2.out',
    smooth: 'power3.out',
    entrance: 'expo.out',
    exit: 'power3.inOut',
    magneticReturn: 'elastic.out(1, 0.55)',
    // CSS cubic-bezier equivalents
    cssStandard: 'cubic-bezier(0.22, 1, 0.36, 1)',
    cssExit: 'cubic-bezier(0.65, 0, 0.35, 1)',
  },

  distance: {
    small: 12,
    medium: 24,
    large: 48,
    clipInset: 100,
  },

  stagger: {
    char: 0.022,
    word: 0.045,
    line: 0.075,
    item: 0.06,
  },

  magnetic: {
    maxOffset: 16, // px (kept within 8px–20px restraint target)
    strength: 0.28,
  },

  scroll: {
    lenisLerp: 0.095,
    revealStart: 'top 86%',
    imageRevealStart: 'top 84%',
    parallaxShift: 36, // px vertical travel across viewport
  },
} as const

export type MotionConfig = typeof motion
