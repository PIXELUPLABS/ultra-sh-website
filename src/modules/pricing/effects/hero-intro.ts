import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The pricing hero's intro, as the other pages' (lib/effects/hero-intro.ts): the headline rises word by word,
 * the "Pricing" label decodes and the intro text fills in. Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initPricingHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".pr-hero");
  initHeroIntro(scope, { root: hero?.querySelector(".split-head") ?? null, rise: ".pr-hero__title", labels: ".eyebrow > span", fill: ".split-head__text" });
}
