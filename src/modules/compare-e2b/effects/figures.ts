import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The page's figures ([data-figure]: the hero's at-a-glance values, the runs per second, the monthly bills),
 * as the pricing page's: blank until their row scrolls into view, then they decode in one after another, and
 * morph again when the pointer comes onto their card ([data-card]). Each keeps its size meanwhile.
 */
export function initE2bFigures(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  // the hero's row is on screen as the page opens: it starts as soon as it is in view (a clamped "top 80%"
  // would sit at scroll 0, where a trigger never counts as entered)
  ([[".ve-glance", "top bottom"], [".ve-perf__row", "clamp(top 80%)"], [".ve-table--scen tbody", "clamp(top 80%)"], [".ve-choose .ve-pair", "clamp(top 80%)"]] as const).forEach(([rowSel, start]) => {
    const row = document.querySelector<HTMLElement>(rowSel);
    const figs = [...(row?.querySelectorAll<HTMLElement>("[data-figure]") ?? [])];
    if (!row || !figs.length) return;
    figs.forEach((el) => {
      const text = originalText(el);
      const r = el.getBoundingClientRect();
      el.style.minWidth = `${(r.width / remPx()).toFixed(3)}rem`;
      el.style.minHeight = `${(r.height / remPx()).toFixed(3)}rem`;
      el.textContent = " ";
      scope.add(() => {
        el.textContent = text;
        el.style.removeProperty("min-width");
        el.style.removeProperty("min-height");
        delete el.dataset.originalText;
      });
    });
    ScrollTrigger.create({
      trigger: row, start, once: true,
      onEnter: scope.safe(() => figs.forEach((el, i) => scrambleIn(scope, el, 0.2 + i * 0.08))),
    });
    if (!hasFinePointer()) return;
    figs.forEach((el) => {
      const card = el.closest<HTMLElement>("[data-card]");
      if (card) scope.on(card, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el))));
    });
  });
}
