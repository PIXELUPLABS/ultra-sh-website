import type { EffectScope } from "@/lib/effects/effect-scope";
import { snapshotChildren } from "@/lib/dom/restore";
import { gsap } from "./gsap";

/** On unmount: the element's own text nodes back, and the remembered text forgotten. */
function restoreLater(scope: EffectScope, el: HTMLElement): void {
  const restore = snapshotChildren(el);
  scope.add(() => {
    restore();
    delete el.dataset.originalText;
  });
}

/* Scramble text, after webisoft.com's implementation:
     hover  → scrambleText { chars: brand letters, speed 1.2 }, 0.8s, ease none
     appear → text blank until in view, scrambleText { speed 1 }, 1.2s, power2.out */

/** webisoft scrambles with its own brand letters ("WEBISOFT"); this site uses its own. */
export const SCRAMBLE_CHARS = "ULTRASH";
const HOVER = { speed: 1.2, duration: 0.8 };
const APPEAR = { speed: 1, duration: 1.2 };

/** The element's text as authored, remembered on first read (the scramble rewrites it). */
export const originalText = (el: HTMLElement): string => (el.dataset.originalText ??= el.textContent ?? "");

/** Decode the element's original text in from whatever it shows now (`duration` in seconds; default 1.2; `chars` the
    letters it cycles through, default the brand's capitals). */
export function scrambleIn(scope: EffectScope, el: HTMLElement, delay = 0, duration = APPEAR.duration, chars = SCRAMBLE_CHARS): void {
  if (scope.reduceMotion) {
    el.textContent = originalText(el);
    return;
  }
  gsap.to(el, {
    scrambleText: { chars, text: originalText(el), speed: APPEAR.speed },
    duration,
    delay,
    ease: "power2.out",
  });
}

/** Re-scramble a label to the same text (hover / focus): `delay` per label in the group; `chars` the letters it
    cycles through (default the brand's capitals). */
export function scrambleOnce(el: HTMLElement, text: string, delay = 0, chars = SCRAMBLE_CHARS): void {
  gsap.killTweensOf(el);
  gsap.to(el, {
    scrambleText: { chars, text, speed: HOVER.speed },
    duration: HOVER.duration,
    delay,
    ease: "none",
  });
}

/**
 * Hover scramble on buttons, nav and footer links and partner names ([data-scramble-hover] hosts with
 * [data-scramble-hover-text] labels): mouse / pen and screens 700px and up.
 */
export function initHoverScramble(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const mm = gsap.matchMedia();
  scope.add(() => mm.revert());
  mm.add("(pointer: fine) and (min-width: 700px)", () => {
    document.querySelectorAll<HTMLElement>("[data-scramble-hover]").forEach((host) => {
      const targets = [...host.querySelectorAll<HTMLElement>("[data-scramble-hover-text]")];
      if (!targets.length) return;
      targets.forEach(originalText);
      targets.forEach((t) => restoreLater(scope, t));
      // a label may name its own letters (data-scramble-chars), e.g. lowercase ones for a mixed-case label, so it
      // doesn't swell into capitals while it morphs
      const run = scope.safe(() => targets.forEach((t, i) => scrambleOnce(t, originalText(t), i * 0.1, t.dataset.scrambleChars)));
      scope.on(host, "mouseenter", run);
      scope.on(host, "focus", run);
    });
  });
}

/**
 * Small labels ([data-scramble-text]) start blank and decode in when they scroll into view: blank them
 * now and return them (the scroll reveals decide when each decodes).
 */
export function prepareAppearLabels(scope: EffectScope): HTMLElement[] {
  const els = [...document.querySelectorAll<HTMLElement>("[data-scramble-text]")];
  els.forEach((el) => restoreLater(scope, el));
  if (!scope.reduceMotion) {
    els.forEach((el) => {
      originalText(el);
      el.textContent = " ";
    });
  }
  return els;
}
