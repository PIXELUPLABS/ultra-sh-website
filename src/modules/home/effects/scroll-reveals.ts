import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { scrambleIn } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";

/* Reveals as things scroll into view: small labels decode, headlines rise word by word, blocks fade up,
   the stats cells stagger in. The footer is sticky under the page, so its reveals are timed off the CTA
   sheet sliding away instead of its own position. */

/** Siblings inside one parent decode 0.2s apart, like webisoft's grid labels. */
export const appearDelay = (el: HTMLElement): number => {
  const sibs = [...el.parentElement!.children].filter((n) => n.hasAttribute("data-scramble-text"));
  return Math.max(0, sibs.indexOf(el)) * 0.2;
};

/**
 * Every [data-scramble-text] label outside the hero and the GPU callouts (those are sequenced by their
 * own sections) decodes once it scrolls into view.
 */
export function initAppearLabels(scope: EffectScope, labels: HTMLElement[], hero: HTMLElement, cta: HTMLElement | null): void {
  labels
    .filter((el) => !hero.contains(el) && !el.classList.contains("gpu__lbl"))
    .forEach((el) => {
      const inFooter = !!el.closest(".footer");
      ScrollTrigger.create({
        trigger: inFooter ? cta : el,
        start: inFooter ? "bottom 35%" : "top 80%",
        once: true,
        onEnter: scope.safe(() => scrambleIn(scope, el, appearDelay(el))),
      });
    });
}

/** Split-word headline reveals ([data-split]; section 2's title runs with its own pin). */
export function initHeadlineReveals(scope: EffectScope, cta: HTMLElement | null): void {
  document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    if (el.classList.contains("gpu__title")) return;
    const { words, revert } = splitWords(el);
    scope.add(revert);
    const inFooter = !!el.closest(".footer");
    gsap.from(words, {
      yPercent: 115, duration: 1.2, ease: EXPO, stagger: 0.035,
      scrollTrigger: inFooter
        ? { trigger: cta, start: "bottom 75%", toggleActions: "play none none reverse" }
        : { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
    });
  });
}

/** Generic fade-up for [data-reveal] outside the hero (the hero has its intro). */
export function initFadeUps(hero: HTMLElement): void {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (hero.contains(el)) return;
    gsap.from(el, {
      y: 30, opacity: 0, duration: 1.1, ease: EXPO,
      scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
    });
  });
}

/** The stats cells come in row by row. */
export function initStatsReveal(): void {
  gsap.from(".stat", {
    opacity: 0, y: 40, duration: 1.1, ease: EXPO, stagger: { each: 0.08, grid: [2, 3], from: "start" },
    scrollTrigger: { trigger: ".stats__grid", start: "top 80%", toggleActions: "play none none reverse" },
  });
}
