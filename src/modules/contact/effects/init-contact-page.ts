import type { Cleanup } from "@/lib/dom/disposer";
import { setRootScale } from "@/lib/dom/root-scale";
import { createEffectScope } from "@/lib/effects/effect-scope";
import { initGlyphFields } from "@/lib/glyph-field/init-glyph-fields";
import { ScrollTrigger } from "@/lib/motion/gsap";
import { initHoverScramble } from "@/lib/motion/scramble";
import { initSmoothScroll } from "@/lib/motion/smooth-scroll";
import { initContactForm } from "./form/contact-form";
import { initLocations } from "./locations/locations";

/** How long the page waits for its fonts before revealing anyway (ms), as on the home page. */
const FONT_WAIT = 1500;

/**
 * Starts the contact page's behaviour and returns one cleanup that undoes it: the shared chrome (scale,
 * smooth scroll, the nav that hides, hover scrambles, the CTA's live glyph field), the form and the map.
 */
export function initContactPage(): Cleanup {
  const scope = createEffectScope();
  const root = document.documentElement;

  scope.safe(() => {
    setRootScale();
    scope.on(window, "resize", setRootScale);
    initGlyphFields(scope);
    initHoverScramble(scope);
    initSmoothScroll(scope, document.querySelector<HTMLElement>("[data-nav]"));
    initContactForm(scope);
    initLocations(scope);

    // the <head> boot script hides the page until the fonts are in (or FONT_WAIT has passed)
    let shown = false;
    const reveal = () => {
      if (shown || scope.disposed) return;
      shown = true;
      root.classList.remove("is-loading");
      ScrollTrigger.refresh();
    };
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, FONT_WAIT))]).then(reveal);
  })();

  return () => scope.dispose();
}
