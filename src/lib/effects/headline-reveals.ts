import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap } from "@/lib/motion/gsap";
import { splitWords } from "@/lib/motion/split-words";
import { startsStill } from "@/lib/effects/still-start";

/**
 * Section headlines ([data-split]) rise word by word as they scroll into view, on every page. The first
 * section's headline (the page's hero, already on screen when it opens) is left as it is, and so is
 * everything in the footer, which sits under the page.
 */
export function initHeadlineReveals(scope: EffectScope): void {
  if (!scope.motion) return;
  document.querySelectorAll<HTMLElement>("main [data-split]").forEach((el) => {
    if (el.closest("main > section:first-of-type") || startsStill(el)) return;
    const { words, revert } = splitWords(el);
    scope.add(revert);
    gsap.from(words, {
      yPercent: 115, duration: 1.2, ease: EXPO, stagger: 0.035,
      scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
    });
  });
}
