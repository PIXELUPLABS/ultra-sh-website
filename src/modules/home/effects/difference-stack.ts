import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { DESKTOP_QUERY, remPx } from "@/lib/dom/root-scale";
import { ScrollTrigger } from "@/lib/motion/gsap";

/** Each covered row's strip left in view (rem): its number and title. */
const STRIP = 11.6;
/** A row's height (rem). */
const ROW = 54;

/**
 * The difference rows stack as they scroll, like the first home page's problem cards: each sticks under
 * the strips of the ones before it and the next slides over it. As a row is covered, its illustration
 * and copy fade (its number and title stay), and its animation pauses once it is covered. Desktop only,
 * and only when the window is tall enough for a row and the two strips above it.
 */
export function initDifferenceStack(scope: EffectScope): void {
  const stack = document.querySelector<HTMLElement>("[data-diff-stack]");
  if (!stack) return;
  const rows = [...stack.querySelectorAll<HTMLElement>(".hp-diff__row")];
  const isStacking = () => stack.classList.contains("is-stacking");
  const setStacking = () => {
    const fits = matches(DESKTOP_QUERY) && window.innerHeight >= remPx() * (ROW + STRIP * (rows.length - 1));
    if (fits !== isStacking()) {
      stack.classList.toggle("is-stacking", fits);
      ScrollTrigger.refresh();
    }
  };
  setStacking();
  scope.on(window, "resize", setStacking);
  scope.add(() => stack.classList.remove("is-stacking"));

  rows.forEach((row, i) => {
    const next = rows[i + 1];
    if (!next) return;
    const body = [row.querySelector<HTMLElement>(".hp-diff__art")!, row.querySelector<HTMLElement>(".hp-diff__foot")!];
    const paint = (self: ScrollTrigger) => {
      const p = isStacking() ? self.progress : 0;
      const o = Math.min(1, Math.max(0, (1 - p) / 0.35)); // fades over the last third of the cover
      body.forEach((el) => (el.style.opacity = o.toFixed(3)));
      row.classList.toggle("is-covered", o === 0);
    };
    scope.add(() => {
      body.forEach((el) => el.style.removeProperty("opacity"));
      row.classList.remove("is-covered");
    });
    ScrollTrigger.create({
      trigger: next, start: "top bottom", end: () => `top ${remPx() * STRIP * (i + 1)}px`,
      invalidateOnRefresh: true, onUpdate: paint, onRefresh: paint,
    });
  });
}
