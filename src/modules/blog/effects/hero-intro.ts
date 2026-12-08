import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The blog hero's intro (lib/effects/hero-intro.ts): the headline rises word by word, the "Blog" label
 * decodes and the intro text fills in; then the featured post: its label and the details' names decode, its
 * title rises and its summary fills in. Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initBlogHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".b-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".split-head") ?? null, rise: ".b-hero__title", labels: ".eyebrow > span", fill: ".split-head__text" },
    [{ root: hero?.querySelector(".b-feat") ?? null, rise: ".b-feat__title", labels: ".eyebrow > span, .b-feat__row dt", fill: ".b-feat__text" }],
  );
}
