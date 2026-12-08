import type { EffectScope } from "@/lib/effects/effect-scope";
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

const inHero = (el: Element) => !!el.closest("main > section:first-of-type");

export function initTextReveals(scope: EffectScope): void {
  if (!scope.motion) return;

  document.querySelectorAll<HTMLElement>(FILL_TEXT).forEach((el) => {
    if (inHero(el) || !el.closest("main") || !el.textContent?.trim()) return;
    // words keep their letters together, so the text wraps exactly as before
    const split = SplitText.create(el, { type: "words, chars", wordsClass: "fill-w", charsClass: "fill-c" });
    scope.add(() => split.revert());
    gsap.fromTo(
      split.chars,
      { opacity: FAINT },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.02,
        scrollTrigger: { trigger: el, start: "top 70%", end: "clamp(bottom 30%)", scrub: true },
      },
    );
  });

  document.querySelectorAll<HTMLElement>(APPEAR_TEXT).forEach((el) => {
    if (inHero(el) || !el.textContent?.trim()) return;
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
