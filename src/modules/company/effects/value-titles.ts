import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The value cards' titles ("Dedicated resources", "Predictable pricing", "Human support"): blank until the
 * cards scroll into view, then they decode in one after another, and morph again when the pointer comes onto
 * their card (as the home hero's proof titles do), through lowercase letters, so the titles don't swell.
 */
const CHARS = "ultrash";
export function initValueTitles(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const titles = [...document.querySelectorAll<HTMLElement>(".co-value__title")];
  if (!titles.length) return;
  titles.forEach((el) => {
    const text = originalText(el);
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: titles[0].closest(".co-values__cards") ?? titles[0],
    start: "clamp(top 75%)",
    once: true,
    onEnter: scope.safe(() => titles.forEach((el, i) => scrambleIn(scope, el, 0.2 + i * 0.15, undefined, CHARS))),
  });
  if (!hasFinePointer()) return;
  titles.forEach((el) => {
    const card = el.closest<HTMLElement>(".co-value");
    if (card) scope.on(card, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el), 0, CHARS)));
  });
}
