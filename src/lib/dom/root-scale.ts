/* Fluid scale: on desktop 1rem = viewport / 144, so the 1440px design maps 1:1 to Figma px / 10 at any
   width. Below 901px the stylesheet's clamp() takes over. The same rule runs before first paint from
   ROOT_SCALE_BOOT_SCRIPT, so the page never renders at the wrong scale. */

export const DESKTOP_QUERY = "(min-width: 901px)";

export function setRootScale(): void {
  const root = document.documentElement;
  root.style.fontSize = window.matchMedia(DESKTOP_QUERY).matches ? root.clientWidth / 144 + "px" : "";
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
