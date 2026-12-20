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
  // each value held at the height of its own text, at the current width: a scramble frame is wider than the
  // text and would wrap onto another line, moving the text above it (the overflow is clipped:
  // styles/sections/locations.css). Measured again before every morph and on resize, as the wrap can change.
  const lock = (el: HTMLElement) => {
    const shown = el.textContent;
    el.style.removeProperty("height");
    el.textContent = originalText(el);
    const h = el.getBoundingClientRect().height;
    el.textContent = shown;
    el.style.height = `${h}px`;
  };
  values.forEach((el) => {
    const text = originalText(el);
    lock(el);
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      el.style.removeProperty("height");
      delete el.dataset.originalText;
    });
  });
  scope.on(window, "resize", () => values.forEach(lock));
  // each value morphs through characters of its own kind, so it keeps its size (the brand's capitals made the
  // mixed-case values swell): lowercase letters for a value with lowercase, digits for a figure
  const charsFor = (el: HTMLElement): string | undefined => {
    const text = originalText(el);
    return /[a-z]/.test(text) ? "ultrash" : /\d/.test(text) ? "0123456789" : undefined;
  };
  ScrollTrigger.create({
    trigger: values[0].closest(".loc__facts") ?? values[0],
    start: "clamp(top 85%)",
    once: true,
    onEnter: scope.safe(() => values.forEach((el, i) => scrambleIn(scope, el, i * 0.15, undefined, charsFor(el)))),
  });
  if (!hasFinePointer()) return;
  values.forEach((el) => {
    const cell = el.closest<HTMLElement>(".loc__fact");
    if (cell) {
      scope.on(cell, "mouseenter", scope.safe(() => {
        lock(el);
        scrambleOnce(el, originalText(el), 0, charsFor(el));
      }));
    }
  });
}
