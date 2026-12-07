import type { EffectScope } from "@/lib/effects/effect-scope";
import { swapNode } from "@/lib/dom/restore";
import { parseInset } from "@/lib/svg/inset";
import { loadSvg } from "@/lib/svg/load-svg";

/** The drawing's frame, in Figma px ("units"). */
export const FRAME_W = 2012;
export const FRAME_H = 986;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A piece's box in frame units, and the box its svg is drawn in (the box grown by the bleed). */
export function pieceGeometry(span: HTMLElement): { box: Box; svgBox: Box } {
  const [t, r, b, l] = parseInset(span.style.inset);
  const box = { x: l * FRAME_W, y: t * FRAME_H, w: (1 - l - r) * FRAME_W, h: (1 - t - b) * FRAME_H };
  const wrap = span.querySelector<HTMLElement>(".pc__b");
  const [bt, br, bb, bl] = parseInset(wrap && wrap.style.inset);
  return { box, svgBox: { x: box.x + bl * box.w, y: box.y + bt * box.h, w: box.w * (1 - bl - br), h: box.h * (1 - bt - bb) } };
}

const heights = new WeakMap<HTMLElement, number>();

/** Lift a piece by `units`, on `translate` in % of its own height, so it stays right at every size. */
export function raisePiece(span: HTMLElement, units: number): void {
  let h = heights.get(span);
  if (h === undefined) {
    h = pieceGeometry(span).box.h;
    heights.set(span, h);
  }
  span.style.translate = units ? `0 ${((-units / h) * 100).toFixed(3)}%` : "";
}

/** Swap a piece's <img> for its inlined <svg> (put back on unmount), so its parts can move. */
export async function inlinePiece(scope: EffectScope, span: HTMLElement): Promise<SVGSVGElement> {
  const img = span.querySelector("img");
  if (!img) throw new Error("no image");
  const svg = await loadSvg(img.getAttribute("src")!);
  if (scope.disposed) throw new Error("disposed");
  svg.removeAttribute("style");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  scope.add(swapNode(img, svg));
  return svg;
}
