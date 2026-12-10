import type { Cleanup } from "@/lib/dom/disposer";
import { setRootScale } from "@/lib/dom/root-scale";
import { initClickSound } from "@/lib/effects/click-sound";
import { createEffectScope, type EffectScope } from "@/lib/effects/effect-scope";
import { initHeadlineReveals } from "@/lib/effects/headline-reveals";
import { initTextReveals } from "@/lib/effects/text-reveals";
import { initGlyphFields } from "@/lib/glyph-field/init-glyph-fields";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { initHoverScramble } from "@/lib/motion/scramble";
import { initSmoothScroll } from "@/lib/motion/smooth-scroll";

/** How long a page waits for its fonts before measuring its scroll triggers anyway (ms). */
const FONT_WAIT = 1500;

/**
 * Starts a page: the shared chrome (scale, smooth scroll, the nav that hides, hover scrambles, live glyph
 * fields), then the page's own effects, then the section headlines' reveals. Returns one cleanup for all of it.
 */
export function initInnerPage(...pageEffects: Array<(scope: EffectScope) => void>): Cleanup {
  const scope = createEffectScope();
  const root = document.documentElement;

  scope.safe(() => {
    setRootScale();
    scope.on(window, "resize", setRootScale);
    initGlyphFields(scope);
    initHoverScramble(scope);
    // a subtle click on every button (lib/effects/click-sound.ts)
    initClickSound(scope);
    initSmoothScroll(scope, document.querySelector<HTMLElement>("[data-nav]"));
    // images and artwork can't be dragged off the page (the CSS covers Chrome and Safari; this, Firefox)
    scope.on(document, "dragstart", (e) => {
      if (e.target instanceof Element && e.target.closest("img, svg")) e.preventDefault();
    });
    pageEffects.forEach((init) => init(scope));
    // section headlines rise word by word as they scroll in (every page)
    initHeadlineReveals(scope);
    // paragraphs fill in letter by letter and labels decode in as they scroll in (every page)
    initTextReveals(scope);

    // the page is already visible (see styles/components/split-head.css); once the fonts are in, drop the
    // loading class and measure the scroll triggers against the final layout
    let done = false;
    const ready = () => {
      if (done || scope.disposed) return;
      done = true;
      root.classList.remove("is-loading");
      ScrollTrigger.refresh();
    };
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(ready);
  })();

  return () => scope.dispose();
}
