import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { initHeroIntro } from "@/lib/effects/hero-intro";
import { originalText, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The compare hero's intro, as the home page's and the blog's (lib/effects/hero-intro.ts): the headline rises
 * word by word, the "Compare" label decodes and the intro text fills in; then the glyph band's readout
 * ("Sandbox · running") decodes, morphing again on hover; then the figures' row: the labels
 * (CPU, Price, Locations) decode and the lines under the figures fill in (the figures themselves decode in
 * effects/hero-figures.ts). Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initCompareHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".cp-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".split-head") ?? null, rise: ".cp-hero__title", labels: ".eyebrow > span", fill: ".split-head__text" },
    [
      { root: hero?.querySelector(".cp-band") ?? null, labels: ".cp-band__status span" },
      { root: hero?.querySelector(".cp-stats") ?? null, labels: ".cp-stat__label span", fill: ".cp-stat__text" },
    ],
  );
  // the band's readout morphs again when the pointer comes onto the band
  const band = hero?.querySelector<HTMLElement>(".cp-band");
  const lines = [...(band?.querySelectorAll<HTMLElement>(".cp-band__status span") ?? [])];
  if (!band || !lines.length || scope.reduceMotion || !hasFinePointer()) return;
  scope.on(band, "mouseenter", scope.safe(() => lines.forEach((el, i) => scrambleOnce(el, originalText(el), i * 0.1))));
}
