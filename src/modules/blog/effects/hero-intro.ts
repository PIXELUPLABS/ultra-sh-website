import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap, ScrollTrigger, SplitText } from "@/lib/motion/gsap";
import { originalText, scrambleIn } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";

/** How long the intro waits for the fonts before playing anyway (ms), as the home page's does. */
const FONT_WAIT = 1500;
/** How faint a letter of the intro text starts (opacity of its own colour), as in the scroll fills. */
const FAINT = 0.2;

/**
 * The blog hero's intro, after the home page's (modules/home/effects/hero-intro.ts) and the text reveals
 * further down (lib/effects/text-reveals.ts): as the page opens, the headline rises out of its mask word by
 * word, the "Blog" label decodes and the intro text fills in letter by letter. The featured post does the
 * same as it comes into view: its label and the details' names decode, its title rises word by word and its
 * summary fills in. Until the fonts are in, these wait hidden (html.is-loading, styles/sections/hero.css).
 * With reduced motion the hero shows as it is.
 */
export function initBlogHeroIntro(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const hero = document.querySelector<HTMLElement>(".b-hero");
  if (!hero) return;
  const head = hero.querySelector<HTMLElement>(".split-head");
  const feat = hero.querySelector<HTMLElement>(".b-feat");

  // the start pose, set before the page shows
  const rise = (el: HTMLElement | null | undefined) => {
    if (!el) return [];
    const { words, revert } = splitWords(el);
    scope.add(revert);
    gsap.set(words, { yPercent: 115 });
    return words;
  };
  const blank = (els: HTMLElement[]) => {
    els.forEach((el) => {
      const text = originalText(el);
      el.textContent = " ";
      scope.add(() => {
        el.textContent = text;
        delete el.dataset.originalText;
      });
    });
    return els;
  };
  const faint = (el: HTMLElement | null | undefined) => {
    if (!el?.textContent?.trim()) return [];
    const split = SplitText.create(el, { type: "words, chars", wordsClass: "fill-w", charsClass: "fill-c" });
    scope.add(() => split.revert());
    gsap.set(split.chars, { opacity: FAINT });
    return split.chars;
  };

  const headWords = rise(head?.querySelector<HTMLElement>(".b-hero__title"));
  const headLabels = blank([...(head?.querySelectorAll<HTMLElement>(".eyebrow > span") ?? [])]);
  const headChars = faint(head?.querySelector<HTMLElement>(".split-head__text"));

  const featWords = rise(feat?.querySelector<HTMLElement>(".b-feat__title"));
  const featLabels = blank([...(feat?.querySelectorAll<HTMLElement>(".eyebrow > span, .b-feat__row dt") ?? [])]);
  const featChars = faint(feat?.querySelector<HTMLElement>(".b-feat__text"));

  const play = (words: HTMLElement[], labels: HTMLElement[], chars: Element[]) => {
    const tl = gsap.timeline({ defaults: { ease: EXPO } });
    if (words.length) tl.to(words, { yPercent: 0, duration: 1.4, stagger: 0.04 }, 0.1);
    if (labels.length) tl.add(scope.safe(() => labels.forEach((el, i) => scrambleIn(scope, el, i * 0.12))), 0.3);
    if (chars.length) tl.to(chars, { opacity: 1, duration: 0.5, stagger: 0.012, ease: "none" }, 0.45);
  };

  let started = false;
  const start = scope.safe(() => {
    if (started) return;
    started = true;
    play(headWords, headLabels, headChars);
    // the featured post plays with the head when it is already in view, otherwise as it comes into view
    if (!feat) return;
    const playFeat = scope.safe(() => play(featWords, featLabels, featChars));
    if (feat.getBoundingClientRect().top < window.innerHeight * 0.8) gsap.delayedCall(0.25, playFeat);
    else ScrollTrigger.create({ trigger: feat, start: "top 80%", once: true, onEnter: playFeat });
  });
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(start);
}
