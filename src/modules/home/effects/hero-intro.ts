import type { EffectScope } from "@/lib/effects/effect-scope";
import { EXPO } from "@/lib/motion/eases";
import { gsap } from "@/lib/motion/gsap";
import { scrambleIn } from "@/lib/motion/scramble";
import { splitWords } from "@/lib/motion/split-words";

/** How long the intro waits for the fonts before playing anyway (ms), as the page's own reveal does. */
const FONT_WAIT = 1500;
/** How long the install command takes to decode as the page opens (s). */
const COMMAND_DECODE = 2.6;

/**
 * The hero's intro as the page first opens, after /home-2's (modules/home-classic/effects/hero/hero-intro.ts):
 * the headline rises out of its mask word by word, the lime strip at the right draws down, and the mono
 * labels (the trust and status lines) and the install command decode. Until the fonts are in these wait hidden (html.is-loading,
 * styles/sections/hero.css), so nothing shows and then jumps. With reduced motion the hero shows as it is.
 */
export function initHeroIntro(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const hero = document.querySelector<HTMLElement>(".hp-hero");
  const title = hero?.querySelector<HTMLElement>(".hp-hero__title");
  const strip = hero?.querySelector<HTMLElement>(".hp-hero__strip");
  if (!hero || !title) return;

  // the start pose, set before the page shows: words below their masks, the strip undrawn, labels blank
  const { words, revert } = splitWords(title);
  scope.add(revert);
  const labels = [...hero.querySelectorAll<HTMLElement>(".hp-hero__trust .hp-mono-lines span, .hp-hero__status span")];
  const command = hero.querySelector<HTMLElement>("[data-install-command]");
  labels.forEach((el) => {
    el.dataset.originalText ??= el.textContent ?? "";
    el.textContent = " ";
  });
  // the install command keeps its line (a no-break space) until it morphs in
  const decoded = command ? [command, ...labels] : labels;
  if (command) {
    command.dataset.originalText ??= command.textContent ?? "";
    command.textContent = "\u00a0";
  }
  scope.add(() => decoded.forEach((el) => {
    el.textContent = el.dataset.originalText ?? el.textContent;
    delete el.dataset.originalText;
  }));
  const tl = gsap.timeline({ paused: true, defaults: { ease: EXPO } });
  tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.4, stagger: 0.04 }, 0.1);
  if (strip) tl.fromTo(strip, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 1.2, ease: "expo.inOut" }, 0.15);
  tl.add(scope.safe(() => labels.forEach((el, i) => scrambleIn(scope, el, i * 0.12))), 0.5);
  // the command decodes slower than the labels (2.6s, not 1.2s), so it reads as it forms
  if (command) tl.add(scope.safe(() => scrambleIn(scope, command, 0, COMMAND_DECODE)), 0.35);
  tl.progress(0).pause(); // render the start pose now

  let started = false;
  const start = scope.safe(() => {
    if (started) return;
    started = true;
    tl.play(0);
  });
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(start);
}
