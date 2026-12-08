import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { createBeamLoop, type BeamLoop } from "@/lib/vendor/beam-loop";

/** The glyph cell (rem), as the pattern drawn on the blocks. */
const CELL = 1.3;

/**
 * The team pictures' lime blocks come alive on hover, like the heroes' glyph fields: a live Beam Loop field
 * (the same renderer and settings as lib/glyph-field) takes the block's place behind the person, moving and
 * heating up under the pointer. The renderer paints white glyphs on black; the CSS inverts them and
 * multiplies them onto the lime (styles/sections/team.css), so they read as the block's own olive glyphs.
 * A field is made on its card's first hover and runs only while the card is hovered. Mouse / pen only;
 * without WebGL2, or with reduced motion, the drawn pattern stays.
 */
export function initTeamArt(scope: EffectScope): void {
  if (scope.reduceMotion || !hasFinePointer()) return;
  document.querySelectorAll<HTMLElement>("[data-person-art]").forEach((art) => {
    const host = art.querySelector<HTMLElement>(".co-person__live");
    const card = art.closest<HTMLElement>(".co-person");
    if (!host || !card) return;
    let field: BeamLoop | null = null, failed = false, timer = 0;

    const make = () => {
      const cv = document.createElement("canvas");
      cv.className = "co-person__field";
      host.append(cv);
      const rows = cv.getBoundingClientRect().height / (CELL * remPx());
      try {
        field = createBeamLoop(cv, {
          pattern: "glyph", maxPixels: 1600, maxDpr: 2, interactive: true, color: "#ffffff",
          glyphScale: Math.max(0.2, (rows * 40) / 1080),
          glyphGlow: true, glyphGlowRad: 14, glyphGlowAmt: 0.72, glyphGlowNear: 0.12,
          glyphHud: false, glyphReadout: false, glyphCursor: "system", glyphHover: 0.95,
        });
      } catch {
        field = null;
      }
      if (!field) {
        failed = true;
        cv.remove();
      }
    };

    scope.on(card, "pointerenter", (e) => {
      if (e.pointerType === "touch" || failed) return;
      if (!field) make();
      if (!field) return;
      window.clearTimeout(timer);
      field.start();
      art.classList.add("is-live");
    });
    scope.on(card, "pointerleave", () => {
      art.classList.remove("is-live");
      // keep it running through the fade back to the drawn pattern, then stop
      window.clearTimeout(timer);
      timer = window.setTimeout(() => field?.stop(), 500);
    });
    scope.add(() => {
      window.clearTimeout(timer);
      field?.stop();
      host.replaceChildren();
      art.classList.remove("is-live");
    });
  });
}
