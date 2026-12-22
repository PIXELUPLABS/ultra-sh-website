import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { originalText, scrambleIn, scrambleOnce } from "@/lib/motion/scramble";

/**
 * The hero's proof cards ("Pause and resume" and the others; on either home page): each title starts blank and decodes in as the
 * cards scroll into view (one after another), then morphs again when the pointer comes onto its card
 * (not with data-proof-title="once": the home page's and the Ultra.cc page's cards).
 */
export function initProofTitles(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const titles = [...document.querySelectorAll<HTMLElement>("[data-proof-title]")];
  if (!titles.length) return;
  titles.forEach((el) => {
    const text = originalText(el);
    el.textContent = " ";
    scope.add(() => {
      el.textContent = text;
      delete el.dataset.originalText;
    });
  });
  // on the home page's cards (.hv-proof) a title morphs through characters of its own kind, so it keeps its size:
  // lowercase letters for a title with lowercase ("Pause and resume"; none that can spell a word with the title's own), digits for a figure ("35,000+", "24/7")
  const charsFor = (el: HTMLElement): string | undefined => {
    if (!el.closest(".hv-proof")) return undefined;
    const text = originalText(el);
    return /[a-z]/.test(text) ? "lnvxkz" : /\d/.test(text) ? "0123456789" : undefined;
  };
  ScrollTrigger.create({
    // the first card, not its title: a title sits low in its card, so a card can be on screen as the page opens
    // with its title still under a "90%" line, and the titles stayed blank until a scroll. Now they decode as soon
    // as the card's top is in view (at once when it already is)
    trigger: titles[0].closest<HTMLElement>(".hp-proof, .hv-proof") ?? titles[0],
    start: "top bottom",
    once: true,
    onEnter: scope.safe(() => titles.forEach((el, i) => scrambleIn(scope, el, i * 0.15, undefined, charsFor(el)))),
  });
  if (!hasFinePointer()) return;
  titles.forEach((el) => {
    if (el.dataset.proofTitle === "once") return;
    const card = el.closest<HTMLElement>(".hp-proof, .hv-proof");
    if (!card) return;
    const chars = charsFor(el);
    scope.on(card, "mouseenter", scope.safe(() => scrambleOnce(el, originalText(el), 0, chars)));
  });
}
