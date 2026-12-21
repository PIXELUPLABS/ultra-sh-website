import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { initHeroIntro } from "@/lib/effects/hero-intro";
import { originalText, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The compare hero's intro, as the home page's (lib/effects/hero-intro.ts): the headline rises word by word (its
 * text shows at once, as on the home and pricing pages); then the glyph band's readout ("Sandbox · running")
 * decodes, morphing again on hover; then the figures' labels (CPU, Price, Locations) decode (the figures
 * themselves decode in effects/hero-figures.ts). Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initCompareHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".cp-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".hv-head") ?? null, rise: ".hv-title" },
    [
      { root: hero?.querySelector(".cp-band") ?? null, labels: ".cp-band__status span" },
      { root: hero?.querySelector(".cp-stats") ?? null, labels: ".cp-stat__label span" },
    ],
  );
  // the band's readout morphs again when the pointer comes onto the band
  const band = hero?.querySelector<HTMLElement>(".cp-band");
  const lines = [...(band?.querySelectorAll<HTMLElement>(".cp-band__status span") ?? [])];
  if (!band || !lines.length || scope.reduceMotion || !hasFinePointer()) return;
  scope.on(band, "mouseenter", scope.safe(() => lines.forEach((el, i) => scrambleOnce(el, originalText(el), i * 0.1))));
}
