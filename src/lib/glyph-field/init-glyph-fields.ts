import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer, matches } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { createBeamLoop, type BeamLoop, type BeamLoopOptions } from "@/lib/vendor/beam-loop";
import { outlineFloor } from "./outline-floor";

/**
 * Live glyph fields (Beam Loop, from Outbound.dev/beam-loop) on every canvas[data-glyph-field].
 * Same defaults as the Beam Loop tool's "Glyph field": HUD, bracket cursor, cell readout, hover heat,
 * click ripples. Rendering only runs while the field is on screen; pointer input is enabled for
 * mouse / trackpad only so it never blocks touch scrolling. Without WebGL2 the static art stays.
 * The canvas's data attributes configure it (see components/ui/glyph-field.tsx).
 */
export function initGlyphFields(scope: EffectScope): void {
  const finePointer = hasFinePointer();

  const startField = (cv: HTMLCanvasElement) => {
    let field: BeamLoop | null = null;
    try {
      // data-glyph-interactive="false" (CTA): idle motion only, no hover heat, cursor or ripples
      const interactive = finePointer && cv.dataset.glyphInteractive !== "false";
      // data-glyph-cell (rem): on-screen cell size; the library fits more rows by raising glyphScale.
      // data-glyph-cell-tab / -phone: a different cell on tablets (601–900px wide) / phones (≤600px)
      const tab = matches("(min-width: 601px) and (max-width: 900px)");
      const phone = matches("(max-width: 600px)");
      const cellRem = parseFloat((tab && cv.dataset.glyphCellTab) || (phone && cv.dataset.glyphCellPhone) || cv.dataset.glyphCell || "0");
      const rows = cellRem ? cv.getBoundingClientRect().height / (cellRem * remPx()) : 27;
      const opts: BeamLoopOptions = {
        // full device resolution up to a 2400 px short side (sharp glyphs on large and high-DPI screens);
        // up to 3× density: the page is sized in vw, so zooming in raises the pixel ratio without enlarging
        // the field; following it keeps the glyphs pin-sharp instead of upscaling a 2× canvas
        pattern: "glyph", maxPixels: 3000, maxDpr: 3, reduceMotion: scope.reduceMotion, interactive,
        color: cv.dataset.glyphColor || null, // glyph colour sampled from the original artwork
        // at least the library's 27 rows, unless the field asks for its exact cell (data-glyph-cell-exact)
        glyphScale: Math.max("glyphCellExact" in cv.dataset ? 0.2 : 1, (rows * 40) / 1080),
        glyphGlow: true, // bloom where the field is heated (cursor, idle sweep, scanner)
        glyphGlowRad: 14, glyphGlowAmt: 0.72, // a tighter, softer bloom than the tool's default (26 / 1.2)
        glyphGlowNear: 0.12, // almost none of the tight halo that blurred glyph edges; the wide glow stays
        glyphCursor: cv.dataset.glyphCursor || "crosshair", // hero: full-frame hairlines; GPU side: the OS arrow
        glyphTextPx: 8, // the cursor's coordinate tags and readout: 8px at most
        // hover heat spot size (× the tool's, at the tool's on-screen scale)
        glyphHover: parseFloat(cv.dataset.glyphHover || "0.95"),
      };
      if ("glyphOutline" in cv.dataset) opts.glyphFloor = outlineFloor(cv);
      field = createBeamLoop(cv, opts);
    } catch {
      field = null;
    }
    if (!field) return;
    const live = field;
    // stopped, not destroyed: destroying loses the canvas's WebGL context for good, and a remount
    // (Fast Refresh, Strict Mode) draws on the same canvas again
    scope.add(() => live.stop());
    live.renderAt(0);
    const host = cv.closest<HTMLElement>("[data-glyph-host]");
    host?.classList.add("is-live");
    scope.add(() => host?.classList.remove("is-live"));
    if (scope.reduceMotion) return; // a still frame only
    scope.observe(
      new IntersectionObserver(([entry]) => (entry.isIntersecting ? live.start() : live.stop()), { rootMargin: "120px" }),
    ).observe(cv);
  };

  // a field further down starts when it comes within a screen of the viewport, not at load (setting one
  // up is real work); its static art shows until then, and the switch happens off-screen
  const startWhenNear = (cv: HTMLCanvasElement) => {
    const io = scope.observe(
      new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          startField(cv);
        },
        { rootMargin: "100% 0px" },
      ),
    );
    io.observe(cv);
  };

  // within a screen of the viewport now (the hero's): start it straight away, while the page is still hidden
  const isNear = (cv: HTMLCanvasElement) => {
    const r = cv.getBoundingClientRect(), vh = window.innerHeight;
    return r.top < vh * 2 && r.bottom > -vh;
  };

  // touch screens (no hover, so the field is idle motion only): a field already near the viewport starts once
  // the page has loaded and the browser is idle (setting it up during load kept the main thread busy while
  // the page was starting), or on the visitor's first scroll, touch or key if that comes sooner. It used to
  // wait for that input alone, so the field stood still after a reload until the screen was touched. Its
  // static art shows until then and the live field fades in over it.
  const afterLoad = (start: () => void) => {
    let done = false;
    let idle = 0;
    let timer = 0;
    const go = () => {
      if (done) return;
      done = true;
      events.forEach((t) => window.removeEventListener(t, go));
      window.removeEventListener("load", whenIdle);
      if (idle) window.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
      start();
    };
    const whenIdle = () => {
      // Safari has no requestIdleCallback: a short pause after load stands in for it
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(go, { timeout: 1200 });
      else timer = window.setTimeout(go, 300);
    };
    const events = ["scroll", "touchstart", "pointerdown", "keydown", "wheel"] as const;
    events.forEach((t) => window.addEventListener(t, go, { passive: true, once: true }));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    scope.add(() => {
      done = true;
      events.forEach((t) => window.removeEventListener(t, go));
      window.removeEventListener("load", whenIdle);
      if (idle) window.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
    });
  };

  document.querySelectorAll<HTMLCanvasElement>("[data-glyph-field]").forEach((cv) => {
    if (cv.offsetWidth && cv.offsetHeight) {
      if (isNear(cv)) {
        if (finePointer) startField(cv);
        else afterLoad(() => startField(cv));
      } else startWhenNear(cv);
      return;
    }
    // hidden in this layout (the GPU side below 900px): start it once it gets a size, e.g. after the
    // window is widened, instead of leaving the static art in place for the rest of the visit
    let started = false;
    const ro = scope.observe(new ResizeObserver(() => check()));
    const check = () => {
      if (started || !cv.offsetWidth || !cv.offsetHeight) return;
      started = true;
      ro.disconnect();
      window.removeEventListener("resize", check);
      startWhenNear(cv);
    };
    ro.observe(cv);
    scope.on(window, "resize", check); // …or simply the window crossing 900px
  });
}
