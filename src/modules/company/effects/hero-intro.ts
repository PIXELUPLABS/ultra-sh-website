import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The company hero's intro, as the home page's, the blog's and the compare page's (lib/effects/hero-intro.ts):
 * the headline rises word by word (its text shows at once, as on the home and pricing pages); then the glyph
 * band's trust lines decode. Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initCompanyHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".co-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".hv-head") ?? null, rise: ".hv-title" },
    [{ root: hero?.querySelector(".co-band") ?? null, labels: ".co-band__line span" }],
  );
}
