import { createSvgElement as el } from "@/lib/svg/create-svg-element";
import { parsePath, type PathSegment } from "@/lib/svg/path";
import type { IllustrationCallout, ProblemIllustration } from "../../data/problem-illustrations";

const LIME = "#D0EF0E";
const LIME_TOP = "#E2F663";

/* Turns a problem card's inlined Figma SVG into an animatable drawing: groups the lifting part, adds
   the stretching guides, the fan's live blades, lamps, lit fins, data pulses, the scan light and the
   hover callouts. Pure DOM building; motion lives in problem-illustration.ts. */

const byNum = (svg: SVGSVGElement, n: number) => svg.querySelector<SVGGraphicsElement>(`[id="Vector ${n}"]`);

/** Wrap layers in a <g> placed where the first one was (they are consecutive, so paint order holds). */
function wrap(svg: SVGSVGElement, nums: number[], cls: string): SVGGElement | null {
  const nodes = nums.map((n) => byNum(svg, n)).filter((n): n is SVGGraphicsElement => !!n);
  if (!nodes.length) return null;
  const g = el("g", { class: cls });
  nodes[0].parentNode!.insertBefore(g, nodes[0]);
  nodes.forEach((n) => g.appendChild(n));
  return g;
}

const copyOf = (src: Element, attrs: Record<string, string | number>) => el("path", { d: src.getAttribute("d") ?? "", ...attrs });

export interface Fan {
  blades: { p: SVGPathElement; segs: PathSegment[] }[];
  cx: number;
  cy: number;
  /** the ring's height / width: the fan face seen in perspective */
  k: number;
}

export interface CalloutTag {
  co: HTMLDivElement;
  lifted: boolean;
  tag: HTMLSpanElement;
  text: string;
  /** when its label decodes, s after hover */
  delay: number;
}

export interface BuiltIllustration {
  lift: SVGGElement | null;
  rise: number;
  guides: { copy: SVGGraphicsElement }[];
  fan: Fan | null;
  /** moves the scan light to u (0–1 along the board; −1 hides it) */
  scan: ((u: number) => void) | null;
  tags: CalloutTag[];
}

function buildCallouts(pill: HTMLElement, svg: SVGSVGElement, list: IllustrationCallout[]): CalloutTag[] {
  const vb = svg.viewBox.baseVal;
  return list.map((c) => {
    const [x, y] = c.at, side = c.to > x ? "right" : "left";
    const co = document.createElement("div");
    co.className = "pco";
    co.setAttribute("aria-hidden", "true");
    co.style.setProperty("--d", `${c.d}ms`);
    const s = el("svg", { class: "pco__svg", viewBox: `0 0 ${vb.width} ${vb.height}`, fill: "none" }, co);
    el("path", { class: "pco__line", d: `M${x} ${y}H${c.to}`, pathLength: 1 }, s);
    el("rect", { class: "pco__node pco__node--near", x: x - 3, y: y - 3, width: 6, height: 6 }, s);
    el("rect", { class: "pco__node pco__node--far", x: c.to - 3, y: y - 3, width: 6, height: 6 }, s);
    const tag = document.createElement("span");
    tag.className = `pco__tag pco__tag--${side}`;
    tag.style.left = `${(c.to + (side === "right" ? 12 : -12)) / 10}rem`;
    tag.style.top = `${y / 10}rem`;
    tag.textContent = c.text;
    co.appendChild(tag);
    pill.appendChild(co);
    return { co, lifted: !!c.lifted, tag, text: c.text, delay: (c.d + 520) / 1000 };
  });
}

/** Build the drawing's moving parts into `svg` (already in the page, so its boxes can be measured). */
export function buildIllustration(id: number, pill: HTMLElement, svg: SVGSVGElement, cfg: ProblemIllustration): BuiltIllustration {
  const rise = cfg.lift ? cfg.lift.rise : 0;
  const lift = cfg.lift ? wrap(svg, cfg.lift.ids, "part-lift") : null;

  /* guides (dashed lines from the board up to the lifted part): rather than stretching them (which
     stretches the dashes too), a copy rides up with the part and shows only above the original's top,
     so the line simply gets longer with the same dash rhythm */
  const vbox = svg.viewBox.baseVal;
  const guides = ((cfg.lift && cfg.lift.guides) || [])
    .map((num, k) => {
      const p = byNum(svg, num);
      if (!p) return null;
      const b = p.getBBox(), clipId = `pguide${id}-${k}`;
      const defs = svg.querySelector("defs") || svg.insertBefore(el("defs", {}), svg.firstChild);
      const cp = el("clipPath", { id: clipId, clipPathUnits: "userSpaceOnUse" }, defs);
      el("rect", { x: -vbox.width, y: -vbox.height, width: vbox.width * 3, height: vbox.height + b.y + 0.5 }, cp);
      const holder = el("g", { "clip-path": `url(#${clipId})` });
      p.parentNode!.insertBefore(holder, p.nextSibling);
      const copy = p.cloneNode(true) as SVGGraphicsElement;
      copy.removeAttribute("id");
      holder.appendChild(copy);
      return { copy };
    })
    .filter((g): g is { copy: SVGGraphicsElement } => !!g);

  /* fan: the blades turn in the plane of the cover. The ring is an axis-aligned ellipse, so a turn by θ
     is scale(1,k)·rotate(θ)·scale(1,1/k) about its centre. That map is applied to the blade outlines'
     points (not as an SVG transform), so their 1px strokes keep their weight at every angle. */
  let fan: Fan | null = null;
  if (cfg.fan) {
    const rb = byNum(svg, cfg.fan.ring)!.getBBox();
    const blades = cfg.fan.blades
      .map((num) => byNum(svg, num) as SVGPathElement | null)
      .filter((p): p is SVGPathElement => !!p)
      .map((p) => ({ p, segs: parsePath(p.getAttribute("d") ?? "") }))
      .filter((b): b is { p: SVGPathElement; segs: PathSegment[] } => !!b.segs);
    fan = { blades, cx: rb.x + rb.width / 2, cy: rb.y + rb.height / 2, k: rb.height / rb.width };
    /* the hub isn't quite concentric with the ring in the drawing, so turning blades would cut into it:
       draw the hub over the blades, filled with the cover's top colour, so their roots tuck under it */
    const hub = byNum(svg, cfg.fan.hub), lastBlade = blades.length && blades[blades.length - 1].p;
    if (hub && lastBlade) {
      hub.setAttribute("fill", "#18181B");
      lastBlade.after(hub);
    }
  }
  (cfg.chip || []).forEach((num) => byNum(svg, num)?.classList.add("chip"));
  (cfg.leds || []).forEach((num) => byNum(svg, num)?.classList.add("led"));
  (cfg.lamps || []).forEach((num) => {
    // port outlines get a lit face that blinks
    const src = byNum(svg, num);
    if (!src) return;
    src.parentNode!.insertBefore(copyOf(src, { fill: LIME_TOP, class: "lamp" }), src);
  });
  (cfg.fins || []).forEach((num, k) => {
    // heatsink fins light up one after another
    const src = byNum(svg, num);
    if (!src) return;
    const f = copyOf(src, { stroke: LIME, "stroke-width": 1.2, fill: "none", "stroke-linejoin": "round", class: "fin-light" });
    f.style.setProperty("--k", String(k));
    src.parentNode!.insertBefore(f, src.nextSibling);
  });
  (cfg.flow || []).forEach((num) => {
    // data pulses along the traces
    const src = byNum(svg, num);
    if (!src) return;
    src.parentNode!.insertBefore(
      copyOf(src, { stroke: LIME_TOP, "stroke-width": 1.5, "stroke-linecap": "round", "stroke-dasharray": "6 26", fill: "none", class: "flow" }),
      src.nextSibling,
    );
  });
  svg.querySelectorAll<SVGElement>(".lamp, .led").forEach((l) => {
    l.style.setProperty("--d", (0.7 + Math.random() * 1.3).toFixed(2) + "s");
    l.style.setProperty("--o", (-Math.random() * 2).toFixed(2) + "s");
  });

  let scan: BuiltIllustration["scan"] = null;
  if (cfg.scan) {
    // a light band sweeping along the board
    const grid = byNum(svg, cfg.scan.grid)!, top = byNum(svg, cfg.scan.top)!;
    const vb = svg.viewBox.baseVal, uid = `pscan${id}`;
    const defs = el("defs", {});
    svg.insertBefore(defs, svg.firstChild);
    const grad = el("linearGradient", { id: uid + "g", gradientUnits: "userSpaceOnUse" }, defs);
    [[0, 0], [0.5, 1], [1, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": "#fff", "stop-opacity": a }, grad));
    const mask = el("mask", { id: uid + "m", maskUnits: "userSpaceOnUse", x: -50, y: -50, width: vb.width + 100, height: vb.height + 100 }, defs);
    el("rect", { x: -50, y: -50, width: vb.width + 100, height: vb.height + 100, fill: `url(#${uid}g)` }, mask);
    const g = el("g", { class: "scan", mask: `url(#${uid}m)` });
    grid.parentNode!.insertBefore(g, grid.nextSibling);
    g.appendChild(copyOf(top, { fill: LIME_TOP, "fill-opacity": 0.12 }));
    g.appendChild(copyOf(grid, { stroke: LIME_TOP, "stroke-opacity": 0.9, "stroke-width": 0.9, fill: "none" }));
    const b = top.getBBox(); // sweep down-right along the board's long axis
    const s0 = [b.x - 30, b.y + b.height * 0.2], s1 = [b.x + b.width + 30, b.y + b.height * 0.8];
    const span = [s1[0] - s0[0], s1[1] - s0[1]], w = 0.16;
    scan = (u) => {
      const cx = s0[0] + span[0] * u, cy = s0[1] + span[1] * u;
      grad.setAttribute("x1", (cx - span[0] * w).toFixed(2));
      grad.setAttribute("y1", (cy - span[1] * w).toFixed(2));
      grad.setAttribute("x2", (cx + span[0] * w).toFixed(2));
      grad.setAttribute("y2", (cy + span[1] * w).toFixed(2));
    };
    scan(-1);
  }

  const tags = buildCallouts(pill, svg, cfg.callouts || []);
  return { lift, rise, guides, fan, scan, tags };
}
