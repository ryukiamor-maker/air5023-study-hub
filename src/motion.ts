/**
 * Shared easing and spring presets for Web interface motion.
 */

export const BENCHO_CURVES = [
  {
    id: 'settle',
    name: 'settle',
    css: 'cubic-bezier(0.24, 1.34, 0.38, 1)',
    tuple: [0.24, 1.34, 0.38, 1] as const,
    note: { en: 'lands with an overshoot', zh: '轻度过冲收束' },
  },
  {
    id: 'glide',
    name: 'glide',
    css: 'cubic-bezier(0.32, 0.72, 0.24, 1)',
    tuple: [0.32, 0.72, 0.24, 1] as const,
    note: { en: 'the workhorse', zh: '主力顺滑曲线' },
  },
  {
    id: 'rise',
    name: 'rise',
    css: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
    tuple: [0.22, 0.61, 0.36, 1] as const,
    note: { en: 'decelerating, going up', zh: '减速上扬进入' },
  },
  {
    id: 'fall',
    name: 'fall',
    css: 'cubic-bezier(0.55, 0.06, 0.68, 0.19)',
    tuple: [0.55, 0.06, 0.68, 0.19] as const,
    note: { en: 'accelerating, coming down', zh: '加速落场退出' },
  },
] as const;

export const QI_EASE = {
  out: [0.22, 1, 0.36, 1] as const,
  in: [0.55, 0.055, 0.675, 0.19] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  sheet: [0.32, 0.72, 0, 1] as const,
  settle: [0.24, 1.34, 0.38, 1] as const,
  glide: [0.32, 0.72, 0.24, 1] as const,
  rise: [0.22, 0.61, 0.36, 1] as const,
  fall: [0.55, 0.06, 0.68, 0.19] as const,
};

export const QI_DURATION = {
  instant: 0.12,
  fast: 0.2,
  base: 0.3,
  slow: 0.48,
  emphasis: 0.72,
} as const;

export const QI_SPRING = {
  /** Sliding pills, segmented tabs, switches — crisp & critically damped. */
  snappy: { type: 'spring' as const, stiffness: 420, damping: 36, mass: 0.9 },
  /** Small floating surfaces, badges, icon swaps. */
  pop: { type: 'spring' as const, stiffness: 380, damping: 30, mass: 0.7 },
  /** Panels, sheets, and expandable containers. */
  fluid: { type: 'spring' as const, stiffness: 300, damping: 28, mass: 0.9 },
  /** Gestures and optional interactions with a subtle bounce. */
  playful: { type: 'spring' as const, stiffness: 310, damping: 22, mass: 0.85 },
};

export const QI_PRESS = {
  button: { scale: 0.97 },
  icon: { scale: 0.92 },
  card: { scale: 0.985 },
} as const;

export const QI_REDUCED = { duration: 0.01 } as const;

export function qiTween(
  duration: number = QI_DURATION.fast,
  ease: readonly [number, number, number, number] = QI_EASE.out,
  delay = 0,
) {
  return {
    duration,
    ease: ease as [number, number, number, number],
    delay,
  };
}

export function qiSwapStates(reduced: boolean | null) {
  const hidden = {
    opacity: 0,
    scale: reduced ? 1 : 0.86,
    filter: reduced ? 'blur(0px)' : 'blur(4px)',
  };
  return {
    initial: hidden,
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: hidden,
    transition: reduced ? QI_REDUCED : qiTween(QI_DURATION.fast),
  };
}
