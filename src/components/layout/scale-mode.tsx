import { rootScalePx, rootTextScale, type ScaleMode as Mode } from "@/lib/dom/root-scale";
import { ScaleModeEffect } from "./scale-mode-effect";

/**
 * Puts the page on another desktop scale (lib/dom/root-scale.ts), for the /home-5…/home-7 trials of
 * big-screen scaling. Render it first in the page, before the nav: its inline script runs while the body
 * is parsed, so the first paint already has the right scale (the <head> boot script only knows the site's
 * own). The client half keeps it right on resize and when the page is reached or left by a page change.
 * Styles for each mode: styles/scale-modes.css.
 */
export function ScaleMode({ mode }: { mode: Exclude<Mode, "width"> }) {
  const script = `(function (r) {
  r.dataset.scale = ${JSON.stringify(mode)};
  if (r.clientWidth > 900) {
    r.style.fontSize = (${rootScalePx.toString()})(r.dataset.scale, r.clientWidth) + 'px';
    var ts = (${rootTextScale.toString()})(r.dataset.scale, r.clientWidth);
    if (ts !== 1) r.style.setProperty('--ts', String(ts));
  }
})(document.documentElement);`;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <ScaleModeEffect mode={mode} />
    </>
  );
}
