// ============================================
// PORTFOLIO — ANIMATION CONSTANTS
// Single source of truth for all animation values
// ============================================

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_SPRING = [0.34, 1.56, 0.64, 1] as const
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const

export const DURATION_FAST = 0.3
export const DURATION_BASE = 0.6
export const DURATION_SLOW = 0.9

export const STAGGER_CHILDREN = 0.04
export const STAGGER_TAGS = 0.03
export const STAGGER_TIMELINE = 0.08
export const STAGGER_WORDS = 0.04

export const ENTER_Y = 24
export const ENTER_X = 40

export const MAGNETIC_RANGE = 80
export const MAGNETIC_INTENSITY = 0.3

// Reusable motion variants
export const fadeUpVariant = {
  hidden: { opacity: 0, y: ENTER_Y },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION_BASE,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const fadeUpContainerVariant = (stagger = STAGGER_CHILDREN) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.1,
    },
  },
})

export const fadeFromLeftVariant = {
  hidden: { opacity: 0, x: -ENTER_X },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION_BASE, ease: EASE_OUT_EXPO },
  },
}

export const fadeFromRightVariant = {
  hidden: { opacity: 0, x: ENTER_X },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION_BASE, ease: EASE_OUT_EXPO },
  },
}

export const scaleInVariant = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION_FAST, ease: EASE_IN_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: DURATION_FAST, ease: EASE_IN_OUT },
  },
}

// Page transition variants
export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT_EXPO },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.2, ease: EASE_IN_OUT },
  },
}
