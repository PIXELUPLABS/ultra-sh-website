import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The company hero's intro, as the home page's, the blog's and the compare page's (lib/effects/hero-intro.ts):
 * the headline rises word by word, the "Company" label decodes and the intro text fills in; then the glyph
 * band's trust lines decode. Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initCompanyHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".co-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".split-head") ?? null, rise: ".co-hero__title", labels: ".eyebrow > span", fill: ".split-head__text" },
    [{ root: hero?.querySelector(".co-band") ?? null, labels: ".co-band__line span" }],
  );
}
