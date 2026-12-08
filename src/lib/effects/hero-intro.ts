import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap, ScrollTrigger, SplitText } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";

/** How long the intro waits for the fonts before playing anyway (ms), as the home page's does. */
const FONT_WAIT = 1500;
/** How faint a letter of the intro text starts (opacity of its own colour), as in the scroll fills. */
const FAINT = 0.2;

/** A part of the hero and what plays in it (selectors inside `root`). */
export interface IntroGroup {
  root: Element | null;
  /** headlines that rise out of their mask word by word */
  rise?: string;
  /** small labels that decode in (the site's text scramble) */
  labels?: string;
  /** text that fills in letter by letter */
  fill?: string;
}

/**
 * An inner page's hero intro, after the home page's (modules/home/effects/hero-intro.ts) and the text
 * reveals further down (lib/effects/text-reveals.ts): as the page opens the head's headline rises word by
 * word, its labels decode and its text fills in letter by letter. The `later` parts do the same once in view
 * (straight after the head if they already are). Until the fonts are in, the page's CSS keeps these pieces
 * hidden (html.is-loading). With reduced motion the hero shows as it is.
 */
export function initHeroIntro(scope: EffectScope, head: IntroGroup, later: IntroGroup[] = []): void {
  if (scope.reduceMotion || !head.root) return;

  // the start pose, set before the page shows
  const prepare = ({ root, rise, labels, fill }: IntroGroup) => {
    const all = <T extends Element>(sel?: string) => (root && sel ? [...root.querySelectorAll<T>(sel)] : []);
    const words = all<HTMLElement>(rise).flatMap((el) => {
      const split = splitWords(el);
      scope.add(split.revert);
      return split.words;
    });
    gsap.set(words, { yPercent: 115 });
    const blanks = all<HTMLElement>(labels).filter((el) => el.textContent?.trim());
    blanks.forEach((el) => {
      const text = originalText(el);
      el.textContent = " ";
      scope.add(() => {
        el.textContent = text;
        delete el.dataset.originalText;
      });
    });
    const chars = all<HTMLElement>(fill).filter((el) => el.textContent?.trim()).flatMap((el) => {
      const split = SplitText.create(el, { type: "words, chars", wordsClass: "fill-w", charsClass: "fill-c" });
      scope.add(() => split.revert());
      return split.chars;
    });
    gsap.set(chars, { opacity: FAINT });
    return scope.safe(() => {
      const tl = gsap.timeline({ defaults: { ease: EXPO } });
      if (words.length) tl.to(words, { yPercent: 0, duration: 1.4, stagger: 0.04 }, 0.1);
      if (blanks.length) tl.add(scope.safe(() => blanks.forEach((el, i) => scrambleIn(scope, el, i * 0.12))), 0.3);
      if (chars.length) tl.to(chars, { opacity: 1, duration: 0.5, stagger: 0.012, ease: "none" }, 0.45);
    });
  };
  const playHead = prepare(head);
  const rest = later.filter((g) => g.root).map((g) => ({ root: g.root!, play: prepare(g) }));

  let started = false;
  const start = scope.safe(() => {
    if (started) return;
    started = true;
    playHead();
    rest.forEach(({ root, play }, i) => {
      if (root.getBoundingClientRect().top < window.innerHeight * 0.9) gsap.delayedCall(0.25 + i * 0.15, play);
      else ScrollTrigger.create({ trigger: root, start: "top 90%", once: true, onEnter: play });
    });
  });
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(start);
}
