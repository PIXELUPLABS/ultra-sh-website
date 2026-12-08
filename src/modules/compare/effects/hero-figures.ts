import type { EffectScope } from "@/lib/effects/effect-scope";
import { remPx } from "@/lib/dom/root-scale";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";

/**
 * The hero's figures (#1, 11×, 5) decode in, the site's text scramble, one after another once they are in
 * view (on screen as the page opens, so straight away). Each keeps its size meanwhile, so nothing moves.
 */
export function initHeroFigures(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const row = document.querySelector<HTMLElement>(".cp-stats");
  const figures = [...document.querySelectorAll<HTMLElement>(".cp-stat__figure")];
  if (!row || !figures.length) return;
  figures.forEach((el) => {
    const text = originalText(el);
    el.style.height = `${(el.getBoundingClientRect().height / remPx()).toFixed(3)}rem`;
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      el.style.removeProperty("height");
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: row, start: "top 90%", once: true,
    onEnter: scope.safe(() => figures.forEach((el, i) => scrambleIn(scope, el, 0.25 + i * 0.15))),
  });
}
