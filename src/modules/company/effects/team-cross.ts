import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";
import { gsap } from "@/lib/motion/gsap";

/** Follow: as enerblock.net's <cross-hair> (its company page's team grid). */
const FOLLOW = { duration: 0.15, ease: "power2.out" };
/** The crosshair stops this far from the cell's right and bottom edges (rem), so its labels stay inside (the
 * reference's 4rem is 64px; here the right one also clears the "X: …" readout beside the crossing). */
const PAD = { right: 7.2, bottom: 4 };

/**
 * The team grid's empty cells, after enerblock.net's company page: while the pointer is over one, hairlines
 * through it cross the cell, a dot marks the crossing and its position in the cell reads "X: …" and "Y: …".
 * It fades in and out with the pointer (0.1s) and follows it with a short ease. Mouse / pen only.
 */
export function initTeamCross(scope: EffectScope): void {
  if (!hasFinePointer()) return;
  document.querySelectorAll<HTMLElement>("[data-cross]").forEach((cell) => {
    const v = cell.querySelector<HTMLElement>(".co-cross__line--v")!;
    const h = cell.querySelector<HTMLElement>(".co-cross__line--h")!;
    const tx = cell.querySelector<HTMLElement>(".co-cross__x")!;
    const ty = cell.querySelector<HTMLElement>(".co-cross__y")!;
    const point = cell.querySelector<HTMLElement>(".co-cross__point")!;
    const host = cell.closest<HTMLElement>(".co-team__cell") ?? cell;
    const dur = scope.reduceMotion ? 0 : FOLLOW.duration;

    scope.on(host, "mouseenter", scope.safe(() => gsap.to(cell, { opacity: 1, duration: 0.1 })));
    scope.on(host, "mouseleave", scope.safe(() => gsap.to(cell, { opacity: 0, duration: 0.1 })));
    scope.on(host, "mousemove", scope.safe((e: MouseEvent) => {
      const r = cell.getBoundingClientRect();
      const rem = remPx();
      const x = Math.min(e.clientX - r.left, r.width - PAD.right * rem);
      const y = Math.min(e.clientY - r.top, r.height - PAD.bottom * rem);
      gsap.to(v, { x, duration: dur, ease: FOLLOW.ease });
      gsap.to(h, { y, duration: dur, ease: FOLLOW.ease });
      gsap.to([tx, ty, point], { x, y, duration: dur, ease: FOLLOW.ease });
      tx.textContent = `X: ${x.toFixed(0)}`;
      ty.textContent = `Y: ${y.toFixed(0)}`;
    }));
  });
}
