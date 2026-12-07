import type { EffectScope } from "@/lib/effects/effect-scope";
import { createSvgElement } from "@/lib/svg/create-svg-element";
import { parseInset } from "@/lib/svg/inset";
import { loadSvg } from "@/lib/svg/load-svg";
import { mapPath, parsePath, serializePath, type PathSegment, type Point } from "@/lib/svg/path";
import { GPU_ORIGIN } from "../../data/gpu-pieces";

/* Spinning fans: each fan's nine blades (pieces 26–34 and 36–44) are re-drawn as live paths in one
   overlay under its hub, and turn in the plane of the shroud: the fan face is a circle seen in
   isometric (an ellipse, height/width ≈ 0.584), so a turn by θ is scale(1,k)·rotate(θ)·scale(1,1/k)
   about the hub. The map is applied to the blade outlines' points every frame (not as an SVG/CSS
   transform), so the strokes keep their weight. */

const K = 0.584;
const TAU = Math.PI * 2;
/** rad/s, like the problem cards' fans */
const SPEED = 3;
const { x: OX, y: OY } = GPU_ORIGIN;

interface Fan {
  /** hub centre in the drawing's units */
  c: Point;
  paths: { el: SVGPathElement; segs: PathSegment[] }[];
  dir: number;
}

/** p → c + M·R(θ)·M⁻¹·(p − c), M = diag(1, K) */
function draw(fan: Fan, theta: number): void {
  const [cx, cy] = fan.c, ct = Math.cos(theta * fan.dir), st = Math.sin(theta * fan.dir);
  const m = ([x, y]: Point) => {
    const dx = x - cx, dy = (y - cy) / K;
    return `${(cx + ct * dx - st * dy).toFixed(2)} ${(cy + K * (st * dx + ct * dy)).toFixed(2)}`;
  };
  fan.paths.forEach(({ el, segs }) => el.setAttribute("d", serializePath(segs, m)));
}

/** Returns `kick`: start turning (called when the figure comes on screen). */
export function initGpuFans(scope: EffectScope, fig: HTMLElement, isOnScreen: () => boolean): () => void {
  const fans: Fan[] = [];
  let raf = 0, last = 0, t0 = 0, angle = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    angle = (angle + SPEED * Math.min(1, (now - t0) / 1200) * dt) % TAU;
    fans.forEach((f) => draw(f, angle));
    raf = isOnScreen() ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (scope.reduceMotion || raf) return;
    last = t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
  scope.add(() => cancelAnimationFrame(raf));

  const shroud = fig.querySelector('[data-layer="shroud"]');
  if (!shroud) return kick;
  const spans = [...shroud.querySelectorAll<HTMLElement>(".pc[data-piece]")];
  const hubs = spans.filter((s) => s.dataset.piece === "35");
  const pick = (a: number, b: number) => spans.filter((s) => +s.dataset.piece! >= a && +s.dataset.piece! <= b);
  const FANS = [
    { blades: pick(26, 34), hub: hubs[0], dir: 1 },
    { blades: pick(36, 44), hub: hubs[1], dir: 1 },
  ];

  FANS.forEach(({ blades, hub, dir }) => {
    if (!blades.length || !hub) return;
    const [hx, hy, hw, hh] = hub.dataset.box!.split(",").map(Number);
    const c: Point = [hx + hw / 2 - OX, hy + hh / 2 - OY];
    Promise.all(blades.map((s) => loadSvg(s.querySelector("img")!.getAttribute("src")!).then((src) => ({ s, src }))))
      .then((list) => {
        if (scope.disposed) return;
        const svg = createSvgElement("svg", { class: "gpu__fanfx", viewBox: "0 0 419 544", "aria-hidden": "true" });
        const paths: Fan["paths"] = [];
        list.forEach(({ s, src }) => {
          const [x, y, w, h] = s.dataset.box!.split(",").map(Number);
          const [t, r, b, l] = parseInset(s.dataset.bleed);
          const vb = src.viewBox.baseVal;
          const bx = x - OX - l * w, by = y - OY - t * h;
          const sx = (w * (1 + l + r)) / (vb.width || w), sy = (h * (1 + t + b)) / (vb.height || h);
          src.querySelectorAll("path").forEach((p) => {
            if (p.closest("clipPath, defs, mask")) return;
            const segs = parsePath(p.getAttribute("d") || "");
            if (!segs) return;
            const pts = mapPath(segs, ([u, v]) => [bx + u * sx, by + v * sy]);
            const el = createSvgElement("path");
            ["fill", "fill-opacity", "stroke", "stroke-linejoin", "stroke-opacity"].forEach((a) => {
              if (p.hasAttribute(a)) el.setAttribute(a, p.getAttribute(a)!);
            });
            if (p.hasAttribute("stroke-width")) el.setAttribute("stroke-width", (+p.getAttribute("stroke-width")! * sx).toFixed(3));
            svg.appendChild(el);
            paths.push({ el, segs: pts });
          });
        });
        hub.before(svg);
        blades.forEach((s) => {
          s.style.visibility = "hidden";
        });
        scope.add(() => {
          svg.remove();
          blades.forEach((s) => s.style.removeProperty("visibility"));
        });
        const fan = { c, paths, dir };
        fans.push(fan);
        draw(fan, angle);
      })
      .catch(() => {});
  });
  return kick;
}
