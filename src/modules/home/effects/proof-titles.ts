import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The hero's proof cards ("Pause and resume" and the others; on either home page): each title starts blank and decodes in as the
 * cards scroll into view (one after another), then morphs again when the pointer comes onto its card.
 */
export function initProofTitles(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const titles = [...document.querySelectorAll<HTMLElement>("[data-proof-title]")];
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
    trigger: titles[0],
    // unclamped: when the cards are already on screen as the page opens (a short hero, a tall window), the start
    // lies above the page's top and the titles decode at once instead of waiting for a scroll
    start: "top 90%",
    once: true,
    onEnter: scope.safe(() => titles.forEach((el, i) => scrambleIn(scope, el, i * 0.15))),
  });
  if (!hasFinePointer()) return;
  titles.forEach((el) => {
    const card = el.closest<HTMLElement>(".hp-proof, .hv-proof");
    if (card) scope.on(card, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el))));
  });
}
