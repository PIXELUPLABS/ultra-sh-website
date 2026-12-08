import type { EffectScope } from "@/lib/effects/effect-scope";
import { createSvgElement } from "@/lib/svg/create-svg-element";
import { loadSvg } from "@/lib/svg/load-svg";
import { endPoints, parsePath, type Point } from "@/lib/svg/path";
import { pieceGeometry } from "./art-geometry";

export interface Ghost {
  el: HTMLSpanElement;
  guides: { y: number; line: SVGLineElement }[];
  /** the part's rise in the ghost svg's own units */
  rise: number;
}

/**
 * The outline a lifted piece leaves where it sat (dashed lime), with guides down its three bottom
 * corners. `withBase` (fans): also its footprint on the board, the top face dropped by the box's
 * height, which lights up (css .why-base) while the part is lit. `isLit` says whether it is lit when the
 * ghost arrives.
 */
export async function buildGhost(scope: EffectScope, span: HTMLElement, rise: number, withBase: boolean, isLit: () => boolean): Promise<Ghost | null> {
  const img = span.querySelector("img");
  if (!img) return null;
  const svg = await loadSvg(img.getAttribute("src")!);
  if (scope.disposed) return null;
  svg.removeAttribute("style");
  svg.setAttribute("aria-hidden", "true");
  const pts: Point[] = [];
  let top: string | null = null, topMaxY = 0;
  for (const p of svg.querySelectorAll("path")) {
    const segs = parsePath(p.getAttribute("d") || "");
    if (segs) {
      const ep = endPoints(segs);
      pts.push(...ep);
      if (/^#18181b$/i.test(p.getAttribute("fill") || "")) {
        top = p.getAttribute("d");
        topMaxY = Math.max(...ep.map((q) => q[1]));
      }
    }
    p.setAttribute("fill", "none");
    p.setAttribute("class", "why-ghost__line");
    ["stroke", "stroke-width", "stroke-opacity"].forEach((a) => p.removeAttribute(a));
  }
  if (!pts.length) return null;
  if (withBase && top) {
    const drop = Math.max(...pts.map((q) => q[1])) - topMaxY;
    const base = createSvgElement("path", { d: top, transform: `translate(0 ${drop.toFixed(2)})`, class: "why-base" });
    const first = svg.querySelector("path")!;
    first.parentNode!.insertBefore(base, first);
  }
  const minX = Math.min(...pts.map((q) => q[0])), maxX = Math.max(...pts.map((q) => q[0]));
  const low = (sel: Point[]) => sel.reduce((a, q) => (q[1] > a[1] ? q : a));
  const corners = [low(pts.filter((q) => q[0] < minX + 0.6)), low(pts.filter((q) => q[0] > maxX - 0.6)), low(pts)];
  const { svgBox } = pieceGeometry(span);
  const k = svgBox.h / svg.viewBox.baseVal.height; // frame units per svg unit
  const guides = corners.map(([x, y]) => ({ y, line: createSvgElement("line", { x1: x, x2: x, y1: y, y2: y, class: "why-guide" }, svg) }));
  const ghost = document.createElement("span");
  ghost.className = "pc why-ghost";
  ghost.style.inset = span.style.inset;
  ghost.style.setProperty("--k", span.style.getPropertyValue("--k"));
  if (isLit()) ghost.classList.add("is-lit");
  const wrap = span.querySelector(".pc__b");
  if (wrap) {
    const w = wrap.cloneNode(false);
    w.appendChild(svg);
    ghost.appendChild(w);
  } else ghost.appendChild(svg);
  span.before(ghost);
  scope.add(() => ghost.remove());
  return { el: ghost, guides, rise: rise / k };
}
