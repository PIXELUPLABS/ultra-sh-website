import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The compare hero's intro, as the home page's (lib/effects/hero-intro.ts): the headline rises word by word and the
 * label decodes (the intro shows at once, as on the home and pricing pages); the figures decode in
 * effects/hero-figures.ts. Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initCompareHeroIntro(scope: EffectScope): void {
  initHeroIntro(scope, { root: document.querySelector(".cp-hero .hv-head"), rise: ".hv-title", labels: ".eyebrow > span" });
}
