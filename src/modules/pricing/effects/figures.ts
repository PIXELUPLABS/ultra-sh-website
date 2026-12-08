import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The plans' prices ($0, $20, $100) and the balance figures ($0.0151, $0.15, 60 s): blank until their row
 * scrolls into view, then they decode in one after another, and morph again when the pointer comes onto
 * their card (as the home page's plan prices and proof titles do). Each keeps its size meanwhile.
 */
export function initPricingFigures(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const groups: [string, string, string][] = [
    [".pr-plans__list", "[data-plan-price]", "[data-plan]"],
    [".pr-balance__row", "[data-fact-figure]", "[data-fact]"],
  ];
  groups.forEach(([rowSel, figSel, cardSel]) => {
    const row = document.querySelector<HTMLElement>(rowSel);
    const figs = [...(row?.querySelectorAll<HTMLElement>(figSel) ?? [])];
    if (!row || !figs.length) return;
    figs.forEach((el) => {
      const text = originalText(el);
      const r = el.getBoundingClientRect();
      el.style.minWidth = `${(r.width / remPx()).toFixed(3)}rem`;
      el.style.minHeight = `${(r.height / remPx()).toFixed(3)}rem`;
      el.textContent = " ";
      scope.add(() => {
        el.textContent = text;
        el.style.removeProperty("min-width");
        el.style.removeProperty("min-height");
        delete el.dataset.originalText;
      });
    });
    ScrollTrigger.create({
      trigger: row, start: "clamp(top 80%)", once: true,
      onEnter: scope.safe(() => figs.forEach((el, i) => scrambleIn(scope, el, 0.2 + i * 0.15))),
    });
    if (!hasFinePointer()) return;
    figs.forEach((el) => {
      const card = el.closest<HTMLElement>(cardSel);
      if (card) scope.on(card, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el))));
    });
  });
}
