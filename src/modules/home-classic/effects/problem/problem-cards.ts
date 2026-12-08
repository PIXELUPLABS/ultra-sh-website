import type { EffectScope } from "@/lib/effects/effect-scope";
import { DESKTOP_QUERY, remPx } from "@/lib/dom/root-scale";
import { matches } from "@/lib/dom/media";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";

/** A card's height plus room for the two headers stacked above it (rem). */
const STACK_MIN_HEIGHT = 54 + 8.8 * 2;
/** Each stacked card's header row (rem): the sticky offset of the next card. */
const HEADER_ROW = 8.8;

/**
 * Sticky stacking cards, only when the viewport fits a card. Returns the check to run again on resize.
 */
export function initProblemStacking(scope: EffectScope): () => void {
  const pcards = document.querySelector<HTMLElement>(".pcards");
  const setStacking = () => {
    if (!pcards) return;
    const fits = matches(DESKTOP_QUERY) && window.innerHeight >= remPx() * STACK_MIN_HEIGHT;
    pcards.classList.toggle("is-stacking", fits);
  };
  setStacking();
  scope.add(() => pcards?.classList.remove("is-stacking"));
  return setStacking;
}

/**
 * As the next card slides over, the covered card closes down to its header row (label and title stay
 * crisp; illustration and body copy fade away), and each illustration floats with the scroll.
 */
export function initProblemCardsScroll(scope: EffectScope): void {
  const pcards = document.querySelector<HTMLElement>(".pcards");
  const cards = [...document.querySelectorAll<HTMLElement>(".pcard")];
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (next) {
      const body = [card.querySelector<HTMLElement>(".pcard__art")!, card.querySelector<HTMLElement>(".pcard__foot")!];
      const paint = (self: ScrollTrigger) => {
        const p = pcards?.classList.contains("is-stacking") ? self.progress : 0;
        const o = Math.min(1, Math.max(0, (1 - p) / 0.35)).toFixed(3); // fades over the last third of the cover
        body.forEach((el) => {
          el.style.opacity = o;
        });
      };
      scope.add(() => body.forEach((el) => el.style.removeProperty("opacity")));
      ScrollTrigger.create({
        trigger: next, start: "top bottom", end: () => `top ${remPx() * HEADER_ROW * (i + 1)}px`,
        invalidateOnRefresh: true, onUpdate: paint, onRefresh: paint,
      });
    }
    gsap.fromTo(card.querySelector("[data-float]"), { y: () => remPx() * 4 }, {
      y: () => -remPx() * 4, ease: "none",
      scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1 },
    });
  });
}
