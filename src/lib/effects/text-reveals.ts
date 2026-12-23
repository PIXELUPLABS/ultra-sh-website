import type { EffectScope } from "@/lib/effects/effect-scope";
import { startsStill } from "@/lib/effects/still-start";
import { gsap, ScrollTrigger, SplitText } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";

/* Text that comes in as the page scrolls, after webisoft.com's:
     paragraphs ([data-fadein] there) fill in letter by letter, scrubbed by the scroll, from a faint tint
       of their colour to their colour, between "top 70%" and "bottom 30%" (a 0.02 stagger per letter)
     small labels ([data-scramble-appear] there) start blank and decode in at "top 80%" (lib/motion/scramble)
   Both leave the page's first section alone (already on screen when the page opens); the paragraphs, the footer too. */

/** The section paragraphs that fill in. */
const FILL_TEXT = [
  ".split-head__text",
  ".hp-text",
  ".hp-diff__text",
  ".co-side-text",
  ".co-net__text",
  ".cp-text",
  ".cta__text",
  "[data-fadein]",
].join(", ");
/** The labels that decode in: the eyebrows' words and anything marked [data-scramble-text]. */
const APPEAR_TEXT = ".eyebrow > span, [data-scramble-text]";
/** How faint a letter starts (opacity of its own colour). */
const FAINT = 0.2;

/**
 * Where a paragraph's fill runs. By default from its top at 70% of the screen to its bottom at 30%. A
 * paragraph inside a card that sticks and is then covered ([data-fill-until] names the card) fills from
 * when it comes into view to when its card reaches its sticking point, so it is complete before the next
 * card slides over it; when the card isn't sticking (small screens), it ends at the card's bottom at 30%.
 */
function fillRange(el: HTMLElement): ScrollTrigger.Vars {
  // [data-fill-with] names an ancestor whose top starts the fill (a paragraph pinned low in a tall column
  // fills as its row comes in, not once it reaches 70% itself); it runs as long as its own range would
  const row = el.dataset.fillWith ? el.closest<HTMLElement>(el.dataset.fillWith) : null;
  if (row) {
    return {
      trigger: row,
      start: "top 70%",
      end: () => `+=${el.offsetHeight + window.innerHeight * 0.4}`,
      scrub: true,
      invalidateOnRefresh: true,
    };
  }
  const card = el.dataset.fillUntil ? el.closest<HTMLElement>(el.dataset.fillUntil) : null;
  if (!card) return { trigger: el, start: "top 70%", end: "clamp(bottom 30%)", scrub: true };
  const sticky = () => getComputedStyle(card).position === "sticky";
  return {
    trigger: el,
    endTrigger: card,
    start: () => (sticky() ? "top bottom" : "top 70%"),
    end: () => (sticky() ? `top ${parseFloat(getComputedStyle(card).top) || 0}px` : "clamp(bottom 30%)"),
    scrub: true,
    invalidateOnRefresh: true,
  };
}

const inHero = (el: Element) => !!el.closest("main > section:first-of-type");

export function initTextReveals(scope: EffectScope): void {
  if (!scope.motion) return;

  document.querySelectorAll<HTMLElement>(FILL_TEXT).forEach((el) => {
    // a section can opt its paragraphs out of the fill ([data-no-fill] on it or an ancestor)
    if (el.closest("[data-no-fill]")) return;
    if (inHero(el) || !el.closest("main") || !el.textContent?.trim()) return;
    // words keep their letters together, so the text wraps exactly as before
    const split = SplitText.create(el, { type: "words, chars", wordsClass: "fill-w", charsClass: "fill-c" });
    scope.add(() => split.revert());
    // the faint start set first (a fromTo whose range is computed doesn't render its start until it begins)
    gsap.set(split.chars, { opacity: FAINT });
    gsap.to(split.chars, { opacity: 1, ease: "none", stagger: 0.02, scrollTrigger: fillRange(el) });
  });

  document.querySelectorAll<HTMLElement>(APPEAR_TEXT).forEach((el) => {
    if (inHero(el) || startsStill(el) || !el.textContent?.trim()) return;
    const text = originalText(el);
    // blank until in view, keeping its line (a no-break space)
    el.textContent = " ";
    scope.add(() => {
      gsap.killTweensOf(el);
      el.textContent = text;
      delete el.dataset.originalText;
    });
    // clamped, so a label near the end of the page still decodes when the page can't scroll it that high
    ScrollTrigger.create({ trigger: el, start: "clamp(top 80%)", once: true, onEnter: scope.safe(() => scrambleIn(scope, el)) });
  });
}
