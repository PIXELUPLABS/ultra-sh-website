export const clamp = (v: number, min: number, max: number): number => (v < min ? min : v > max ? max : v);

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/** Hermite smoothstep of x between e0 and e1. */
export const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Smoothstep on 0–1. */
export const smooth = (t: number): number => t * t * (3 - 2 * t);
