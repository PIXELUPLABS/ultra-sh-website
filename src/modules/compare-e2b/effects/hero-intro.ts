import type { EffectScope } from "@/lib/effects/effect-scope";
import { initHeroIntro } from "@/lib/effects/hero-intro";

/**
 * The hero's intro, as the other pages' (lib/effects/hero-intro.ts): the headline rises word by word and the
 * label decodes; then the "at a glance" row's labels decode and its note fills in (its figures: effects/figures.ts).
 * Hidden until the fonts are in: styles/sections/hero.css.
 */
export function initE2bHeroIntro(scope: EffectScope): void {
  const hero = document.querySelector(".ve-hero");
  initHeroIntro(
    scope,
    { root: hero?.querySelector(".split-head") ?? null, rise: ".ve-hero__title", labels: ".eyebrow > span" },
    [{ root: hero?.querySelector(".ve-glance") ?? null, labels: "[data-glance-label]", fill: ".ve-glance__note" }],
  );
}
