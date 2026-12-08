import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap } from "@/lib/motion/gsap";

/** The benchmark's bars roll out from the left as their row scrolls in, as the other charts' do (the lime one first). */
export function initRunBars(scope: EffectScope): void {
  const bars = [...document.querySelectorAll<HTMLElement>("[data-run-bar]")];
  if (!bars.length || scope.reduceMotion) return;
  gsap.set(bars, { scaleX: 0 });
  scope.add(() => gsap.set(bars, { clearProps: "transform" }));
  gsap.to(bars, {
    scaleX: 1, duration: 1.4, ease: EXPO, stagger: 0.15,
    scrollTrigger: { trigger: ".ve-perf__row", start: "clamp(top 75%)", once: true },
  });
}
