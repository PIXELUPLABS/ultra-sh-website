import type { EffectScope } from "@/lib/effects/effect-scope";
import { remPx } from "@/lib/dom/root-scale";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";

/**
 * The plan prices ($0, $20, $100) and the billing example's figure ($0.76) decode in, the site's text scramble, as the plans come into view: blank
 * until then, then they cycle through the brand letters into their figures, one plan after another. Each
 * keeps its final width throughout, so nothing beside or below it moves.
 */
export function initPlanPrices(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const list = document.querySelector<HTMLElement>(".hp-plans__list");
  const prices = [...document.querySelectorAll<HTMLElement>(".hp-plan__price b")];
  if (!list || !prices.length) return;
  prices.forEach((el) => {
    const text = originalText(el);
    // a fixed width (not a minimum): a scrambled frame can be wider than the figure ("$10H"); it spills into
    // the gap beside it instead of pushing "/ month" along
    // and a fixed height: a scramble frame can be empty for an instant, which collapsed the row
    const r = el.getBoundingClientRect();
    el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
    el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
    el.style.flex = "none";
    el.style.whiteSpace = "nowrap";
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      ["width", "height", "flex", "white-space"].forEach((p) => el.style.removeProperty(p));
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: list, start: "top 75%", once: true,
    onEnter: scope.safe(() => prices.forEach((el, i) => scrambleIn(scope, el, 0.1 + i * 0.15))),
  });

  // the billing example's figure ($0.76), held the same way, decodes as its card comes into view
  const example = document.querySelector<HTMLElement>(".hp-example .hp-figure");
  if (!example) return;
  const text = originalText(example);
  const r = example.getBoundingClientRect();
  example.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
  example.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
  example.textContent = "\u00a0";
  scope.add(() => {
    example.textContent = text;
    ["width", "height"].forEach((p) => example.style.removeProperty(p));
    delete example.dataset.originalText;
  });
  ScrollTrigger.create({
    trigger: example.closest(".hp-example") ?? example, start: "top 75%", once: true,
    onEnter: scope.safe(() => scrambleIn(scope, example, 0.15)),
  });
}

/**
 * The why cards' figures (Tier-1, 35,000+, 24/7) decode in, the site's text scramble, one card after another
 * as the cards come into view. Each keeps its size meanwhile, so nothing in its card moves.
 */
export function initWhyFigures(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const cards = document.querySelector<HTMLElement>(".hp-why__cards");
  const figures = [...document.querySelectorAll<HTMLElement>(".hp-why__card .hp-figure")];
  if (!cards || !figures.length) return;
  figures.forEach((el) => {
    const text = originalText(el);
    const r = el.getBoundingClientRect();
    el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
    el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
    el.textContent = "\u00a0";
    scope.add(() => {
      el.textContent = text;
      ["width", "height"].forEach((p) => el.style.removeProperty(p));
      delete el.dataset.originalText;
    });
  });
  ScrollTrigger.create({
    trigger: cards, start: "top 75%", once: true,
    onEnter: scope.safe(() => figures.forEach((el, i) => scrambleIn(scope, el, 0.1 + i * 0.15))),
  });
}

/**
 * The price comparison's lead figure ($0.0151) decodes in, the site's text scramble, as its block comes into
 * view: blank until then, held at its size meanwhile, so nothing around it moves.
 */
export function initPricesFigure(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const el = document.querySelector<HTMLElement>(".hp-prices__fig .hp-figure");
  if (!el) return;
  const text = originalText(el);
  const r = el.getBoundingClientRect();
  el.style.width = `${(r.width / remPx()).toFixed(3)}rem`;
  el.style.height = `${(r.height / remPx()).toFixed(3)}rem`;
  el.textContent = "\u00a0";
  scope.add(() => {
    el.textContent = text;
    ["width", "height"].forEach((p) => el.style.removeProperty(p));
    delete el.dataset.originalText;
  });
  ScrollTrigger.create({
    trigger: el.closest(".hp-prices__fig") ?? el, start: "top 75%", once: true,
    onEnter: scope.safe(() => scrambleIn(scope, el, 0.15)),
  });
}
