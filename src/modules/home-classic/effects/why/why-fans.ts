import type { EffectScope } from "@/lib/effects/effect-scope";
import { fitEllipse, type Ellipse } from "@/lib/svg/ellipse";
import { endPoints, parsePath, serializePath, type PathSegment, type Point } from "@/lib/svg/path";
import { inlinePiece } from "./art-geometry";

/* Fans: every rotor's blades turn in the plane of its fan face, all the time (faster when lit). The face
   is an ellipse (a circle seen in isometric); the blades are re-drawn through ellipse · rotation ·
   ellipse⁻¹ about its centre, point by point, so the 1px strokes keep their weight. */

/** rad/s, as the problem card's fan; up to 2.6× that while the fans are lit */
const SPEED = 3;

interface Rotor {
  E: Ellipse;
  blades: { p: SVGPathElement; segs: PathSegment[] }[];
  angle: number;
  /** which fan (data-i) */
  i: number;
}

function drawRotor(f: Rotor, theta: number): void {
  const { cx, cy, rx, ry, phi } = f.E, cp = Math.cos(phi), sp = Math.sin(phi), ct = Math.cos(theta), st = Math.sin(theta);
  // p → centre + E·R(θ)·E⁻¹·(p − centre), with E = R(φ)·diag(rx, ry)
  const m = ([x, y]: Point) => {
    const dx = x - cx, dy = y - cy;
    let u = (cp * dx + sp * dy) / rx, v = (-sp * dx + cp * dy) / ry; // E⁻¹
    const u2 = ct * u - st * v, v2 = st * u + ct * v; // R(θ)
    u = u2 * rx;
    v = v2 * ry; // diag
    return `${(cx + cp * u - sp * v).toFixed(2)} ${(cy + sp * u + cp * v).toFixed(2)}`; // R(φ)
  };
  f.blades.forEach(({ p, segs }) => p.setAttribute("d", serializePath(segs, m)));
}

interface FanState {
  /** the fans are lit (point 3 is being read) */
  lit(): boolean;
  /** fan i's lift, 0 → 1 */
  lift(i: number): number;
}

/** Inline the six rotors and turn them while the drawing is on screen. Returns `kick` (start turning). */
export function initWhyFans(scope: EffectScope, art: HTMLElement, state: FanState, isOnScreen: () => boolean): () => void {
  const fans: Rotor[] = [];
  art.querySelectorAll<HTMLElement>("[data-rotor]").forEach((span) => {
    inlinePiece(scope, span)
      .then((svg) => {
        const paths = [...svg.querySelectorAll("path")];
        if (paths.length < 2) return;
        const rim = parsePath(paths[0].getAttribute("d") || "");
        // the blades: the stroke-only paths (the rim and the hub are filled)
        const blades = paths
          .slice(1)
          .filter((p) => !p.getAttribute("fill") || p.getAttribute("fill") === "none")
          .map((p) => ({ p, segs: parsePath(p.getAttribute("d") || "") }))
          .filter((s): s is { p: SVGPathElement; segs: PathSegment[] } => !!s.segs);
        if (!rim || !blades.length) return;
        const E = fitEllipse(endPoints(rim));
        if (!isFinite(E.rx) || !isFinite(E.ry)) return;
        fans.push({ E, blades, angle: 0, i: +span.dataset.i! });
      })
      .catch(() => {});
  });

  let raf = 0, last = 0, t0 = 0, boost = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const ramp = Math.min(1, (now - t0) / 1200);
    boost += ((state.lit() ? 1 : 0) - boost) * Math.min(1, dt * 3); // eases into and out of the faster spin
    fans.forEach((f) => {
      const up = state.lift(f.i);
      f.angle = (f.angle + SPEED * ramp * (1 + 1.6 * boost * (0.4 + 0.6 * up)) * dt) % (Math.PI * 2);
      drawRotor(f, f.angle);
    });
    raf = isOnScreen() ? requestAnimationFrame(tick) : 0;
  };
  scope.add(() => cancelAnimationFrame(raf));
  return () => {
    if (scope.reduceMotion || raf) return;
    last = t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
}
