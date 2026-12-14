/* Fluid scale: on desktop 1rem = viewport / 144, so the 1440px design maps 1:1 to Figma px / 10 at any
   width. Below 901px the stylesheet's clamp() takes over. The same rule runs before first paint from
   ROOT_SCALE_BOOT_SCRIPT, so the page never renders at the wrong scale.

   A page can ask for another desktop scale through <html data-scale="…"> (components/layout/scale-mode.tsx,
   the /home-5, /home-6 and /home-7 trials of big-screen scaling; max is also on the home page, /). With no data-scale the rule above is unchanged. */

export const DESKTOP_QUERY = "(min-width: 901px)";

/** The desktop scales a page can ask for. "width" is the site's own (1rem = width / 144). */
export type ScaleMode = "width" | "ease" | "tight" | "max";

/**
 * 1rem in CSS px on desktop for a window w wide. Self-contained (no imports, no closures): its source is
 * also inlined as a script at the top of a page's body, so the first paint has the right scale.
 * - ease: width / 144 up to 1440, then growing about a third as fast (+0.36px per 100px), stopping at 15px
 * - tight: the site's own scale (width / 144); the page tightens its spacing in CSS instead
 * - max:  width / 144 up to a 1660px window, then fixed (11.53px): a 1660px-wide page, centred
 */
export function rootScalePx(mode: string | undefined, w: number): number {
  const byWidth = w / 144;
  if (mode === "max") return Math.min(byWidth, 1660 / 144);
  if (mode === "ease") return w <= 1440 ? byWidth : Math.min(10 + (w - 1440) * 0.0036, 15);
  return byWidth;
}

export function setRootScale(): void {
  const root = document.documentElement;
  root.style.fontSize = window.matchMedia(DESKTOP_QUERY).matches
    ? rootScalePx(root.dataset.scale, root.clientWidth) + "px"
    : "";
}

/** The current size of 1rem in CSS px. */
export function remPx(): number {
  return parseFloat(getComputedStyle(document.documentElement).fontSize);
}

/**
 * Inline <head> script: sets the desktop scale and hides the page (html.is-loading) until the fonts are
 * in, with a 3s safety net. The page effects remove the class once everything is ready. A page reached
 * through the page change (lib/effects/page-transition.ts) also opens covered in black (html.is-curtain)
 * until its tiles take over.
 */
export const ROOT_SCALE_BOOT_SCRIPT = `(function (d) {
  var r = d.documentElement;
  if (r.clientWidth > 900) r.style.fontSize = r.clientWidth / 144 + 'px';
  r.classList.add('is-loading');
  try { if (sessionStorage.getItem('ultra-curtain')) r.classList.add('is-curtain'); } catch (e) {}
  setTimeout(function () { r.classList.remove('is-loading'); r.classList.remove('is-curtain'); }, 3000);
})(document);`;
