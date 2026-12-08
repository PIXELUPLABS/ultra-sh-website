import type { EffectScope } from "@/lib/effects/effect-scope";
import { ScrollTrigger } from "@/lib/motion/gsap";

/**
 * The price comparison's bars grow from nothing to their length as the table comes into view, one row after
 * another (the motion is CSS: styles/sections/prices.css). Not with reduced motion: they stand full.
 */
export function initPriceBars(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const table = document.querySelector<HTMLElement>(".hp-prices__table");
  if (!table) return;
  table.classList.add("is-armed");
  scope.add(() => table.classList.remove("is-armed", "is-grown"));
  ScrollTrigger.create({
    trigger: table, start: "top 80%", once: true,
    onEnter: scope.safe(() => table.classList.add("is-grown")),
  });
}
