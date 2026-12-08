import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The network row under the map ("3Tbps+, spare capacity held" and the others): each value starts blank and
 * decodes in as the row scrolls into view, one after another, then morphs again when the pointer comes onto
 * its cell (as the home hero's proof titles do).
 */
export function initNetworkFacts(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const values = [...document.querySelectorAll<HTMLElement>(".loc__fact dd")];
  if (!values.length) return;
  values.forEach((el) => {
    const text = originalText(el);
    // its height held, so a scramble frame that wraps differently doesn't move the row
    el.style.minHeight = `${el.getBoundingClientRect().height}px`;
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      el.style.removeProperty("min-height");
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: values[0].closest(".loc__facts") ?? values[0],
    start: "clamp(top 85%)",
    once: true,
    onEnter: scope.safe(() => values.forEach((el, i) => scrambleIn(scope, el, i * 0.15))),
  });
  if (!hasFinePointer()) return;
  values.forEach((el) => {
    const cell = el.closest<HTMLElement>(".loc__fact");
    if (cell) scope.on(cell, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el))));
  });
}
