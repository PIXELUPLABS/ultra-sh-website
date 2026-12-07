import { createDisposer, type Disposer } from "@/lib/dom/disposer";
import { prefersReducedMotion } from "@/lib/dom/media";
import { gsap, registerGsap } from "@/lib/motion/gsap";

/**
 * What every page effect gets: the visitor's motion preference, a disposer for its own teardown, and a
 * GSAP context, so tweens and ScrollTriggers it creates, even later from an event handler (`safe`),
 * are killed and their inline styles reverted when the page unmounts.
 */
export interface EffectScope extends Disposer {
  /** prefers-reduced-motion: reduce */
  readonly reduceMotion: boolean;
  /** scroll and intro motion runs (no reduced-motion preference) */
  readonly motion: boolean;
  /** Wrap a callback so the GSAP work it does belongs to this scope. */
  safe<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R;
}

export function createEffectScope(): EffectScope {
  registerGsap();
  const disposer = createDisposer();
  const ctx = gsap.context(() => {});
  const reduceMotion = prefersReducedMotion();
  const scope: EffectScope = {
    ...disposer,
    get disposed() {
      return disposer.disposed;
    },
    reduceMotion,
    motion: !reduceMotion,
    safe: (fn) => (...args) => ctx.add(() => fn(...args)),
    dispose() {
      // GSAP first (it restores the inline styles it set), then the effects' own teardown
      ctx.revert();
      disposer.dispose();
    },
  };
  return scope;
}
