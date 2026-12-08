import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { clamp01 } from "@/lib/math/clamp";
import { easeOutBack } from "@/lib/math/easing";
import { gsap } from "@/lib/motion/gsap";
import { scrambleOnce } from "@/lib/motion/scramble";

/* The blog's featured illustration (three server nodes on a rack), animated like the /home-2 problem cards
   (modules/home-classic/effects/problem): no reveal, in place from the first frame.
   - Stacked, then opening: at rest the three nodes sit closed, each on the one below and the lowest on the
     rack (the still image shows this too). In view, the stack springs open (ease-out-back), the top node
     first, each a beat after the one above, a little past the drawing into an exploded view, dashed guides
     rising from the rack's edges to the top node's and lengthening with it (drawn from the rack up, so the
     dashes keep their places); a light band sweeps the lowest node and the status lights blink. It closes
     again unseen once fully off screen, so it opens again next time.
   - Callouts while the featured post is hovered or focused, anywhere on it (a tap on the picture toggles them
     on touch): vertical leaders, up or down to labels above and below the stack. The near node
     pops on the part, the white line draws out, the end node pops and the label slides in, scrambling.
   - /home-2's GPU tilt: near the drawing it turns toward the cursor in 3D, its parts parting in depth.
   The SVG is inlined so its parts can move; the picture stays as the fallback (and with reduced motion). */

const NS = "http://www.w3.org/2000/svg";
const LIME_TOP = "#E2F663";
const VB = { w: 696, h: 504 };
/** units the top node rises; the middle node rises half as far */
/** beyond the drawing, how far each node opens (units): top, middle, lowest */
const OPEN = { top: 22, mid: 11, low: 0 };
/** each node starts opening this long after the one above it (ms), and takes OPEN_MS */
const STAGGER = 90;
const OPEN_MS = 950;
/** the closed stack holds this long before it opens: longer the first time, as the page opens (ms) */
const HOLD_FIRST = 550, HOLD = 120;

/** how far the drawing's parts sit below where they were drawn (units; featured-servers.svg moves each part
 * group by it): the open stack, as it shows in view, centred in the picture */
const SHIFT = 20;

interface Callout {
  text: string;
  /** the node on the part, in drawing units (as drawn, before SHIFT) */
  at: [number, number];
  /** where the line ends (y): above the part (the label over it) or below (the label under it) */
  to: number;
  /** the part it rides with */
  part: "top" | "mid" | "low" | "rack";
  d: number;
}

/* vertical leaders: the lit node's up past the top node (behind it: the callouts' layer sits between the
   two), its label above the stack; the lowest node's and the rack's down, their labels under it. Each line
   ends 40 units from the picture's top or bottom once the stack is open */
const CALLOUTS: Callout[] = [
  { text: "Node_02 · Active", at: [470, 263], to: 40 - SHIFT + 11, part: "mid", d: 0 },
  { text: "Node_01", at: [228, 300], to: 464 - SHIFT, part: "low", d: 160 },
  { text: "Rack · Dallas", at: [430, 392], to: 464 - SHIFT, part: "rack", d: 320 },
];

const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element) => {
  const n = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
  parent?.append(n);
  return n;
};

/** Points along a shape's outline (drawing units), for finding its corners. */
function outline(p: SVGGeometryElement, step = 1.5): [number, number][] {
  const len = p.getTotalLength(), pts: [number, number][] = [];
  for (let s = 0; s <= len; s += step) {
    const q = p.getPointAtLength(s);
    pts.push([q.x, q.y]);
  }
  return pts;
}

/** The three visible vertical edges of an isometric slab: left, front and right, as x with the top / bottom y there. */
function edges(pts: [number, number][]) {
  const xs = pts.map((p) => p[0]), minX = Math.min(...xs), maxX = Math.max(...xs);
  const front = pts.reduce((a, b) => (b[1] > a[1] ? b : a));
  const at = (x: number) => pts.filter((p) => Math.abs(p[0] - x) < 1.2).map((p) => p[1]);
  return [minX, front[0], maxX].map((x) => ({ x, top: Math.min(...at(x)), bottom: Math.max(...at(x)) }));
}

/** The lowest point of a shape's outline (its front corner, in an isometric drawing). */
const frontY = (p: SVGGeometryElement) => Math.max(...outline(p).map((q) => q[1]));

/**
 * How far down each node moves to close the stack (units): each sits on the one below, the lowest on the
 * rack. A node's side is its first path, its top face the second; a node rests where its side's front
 * corner meets the front corner of the top face below it.
 */
export function closedOffsets(top: SVGGElement, mid: SVGGElement, low: SVGGElement, rack: SVGGElement) {
  const side = (g: SVGGElement) => g.querySelectorAll<SVGGeometryElement>("path")[0];
  const face = (g: SVGGElement) => g.querySelectorAll<SVGGeometryElement>("path")[1];
  const rackTop = rack.querySelectorAll<SVGGeometryElement>("path")[1] ?? rack.querySelector<SVGGeometryElement>("path")!;
  const lowD = frontY(rackTop) - frontY(side(low));
  const midD = frontY(face(low)) + lowD - frontY(side(mid));
  const topD = frontY(face(mid)) + midD - frontY(side(top));
  return { top: topD, mid: midD, low: lowD };
}

export function initFeaturedArt(scope: EffectScope): void {
  if (scope.reduceMotion) return;
  const media = document.querySelector<HTMLElement>(".b-feat__media");
  const holder = media?.querySelector<HTMLElement>("[data-feat-art]");
  const pic = holder?.querySelector("img");
  if (!media || !holder || !pic || !holder.dataset.featArt) return;

  void fetch(holder.dataset.featArt)
    .then((r) => (r.ok ? r.text() : null))
    .catch(() => null)
    .then((text) => {
      if (scope.disposed || !text?.includes("<svg")) return;
      const box = document.createElement("div");
      box.innerHTML = text;
      const svg = box.querySelector("svg");
      if (!svg) return;
      svg.removeAttribute("class");
      svg.classList.add("feat__svg");
      svg.setAttribute("aria-hidden", "true");
      // a stage in the picture's place: the drawing, later split into layers for the tilt
      const stage = document.createElement("div");
      stage.className = "feat__stage";
      stage.append(svg);
      pic.replaceWith(stage);
      scope.add(() => stage.replaceWith(pic));
      build(scope, media, stage, svg);
    });
}

function build(scope: EffectScope, media: HTMLElement, stage: HTMLElement, svg: SVGSVGElement): void {
  // the drawing's own callouts and hover targets give way to /home-2's
  svg.querySelectorAll(".iso-callout, .iso-hits").forEach((n) => n.remove());
  const top = svg.querySelector<SVGGElement>(".iso-node--top");
  const mid = svg.querySelector<SVGGElement>(".iso-node--mid");
  const low = svg.querySelector<SVGGElement>(".iso-node--low");
  const rack = svg.querySelector<SVGGElement>(".iso-rack");
  if (!top || !mid || !low || !rack) return;
  const defs = svg.querySelector("defs") || svg.insertBefore(el("defs", {}), svg.firstChild);
  const closed = closedOffsets(top, mid, low, rack);

  // ---- exploded view: guides from the rack's edges up to the top node's, drawn behind the nodes ----
  const topEdges = edges(outline(top.querySelector<SVGGeometryElement>("path")!));
  // the rack's upper dashed outline (its second path)
  const rackOutline = rack.querySelectorAll<SVGGeometryElement>("path")[1] ?? rack.querySelector<SVGGeometryElement>("path");
  if (!rackOutline) return;
  const rackEdges = edges(outline(rackOutline));
  const guides = el("g", { class: "feat__guides", transform: `translate(0 ${SHIFT})`, fill: "none", stroke: "#5A5A60", "stroke-width": 0.9, "stroke-dasharray": "3 3" });
  rack.closest(".iso-par")!.after(guides);
  const guideLines = topEdges
    .map((t, k) => (rackEdges[k] ? { x: t.x, from: rackEdges[k].top, to: t.bottom, p: el("path", {}, guides) } : null))
    .filter((g): g is { x: number; from: number; to: number; p: SVGPathElement } => !!g);

  // ---- the scan: a lime copy of the lowest node, under a gradient band sweeping along it ----
  const grad = el("linearGradient", { id: "feat-scan-g", gradientUnits: "userSpaceOnUse" }, defs);
  [[0, 0], [0.5, 1], [1, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": "#fff", "stop-opacity": a }, grad));
  const mask = el("mask", { id: "feat-scan-m", maskUnits: "userSpaceOnUse", x: -50, y: -50, width: VB.w + 100, height: VB.h + 100 }, defs);
  el("rect", { x: -50, y: -50, width: VB.w + 100, height: VB.h + 100, fill: "url(#feat-scan-g)" }, mask);
  const scanCopy = low.cloneNode(true) as SVGGElement;
  [scanCopy, ...scanCopy.querySelectorAll<SVGElement>("*")].forEach((n) => {
    n.removeAttribute("class");
    const st = n.getAttribute("stroke"), fl = n.getAttribute("fill");
    if (st && st !== "none") n.setAttribute("stroke", LIME_TOP);
    if (fl && fl !== "none") {
      n.setAttribute("fill", LIME_TOP);
      n.setAttribute("fill-opacity", "0.12");
    }
  });
  scanCopy.setAttribute("class", "feat__scan");
  scanCopy.setAttribute("mask", "url(#feat-scan-m)");
  low.append(scanCopy);
  const lb = low.getBBox();
  const s0 = [lb.x - 30, lb.y + lb.height * 0.2], s1 = [lb.x + lb.width + 30, lb.y + lb.height * 0.8];
  const span = [s1[0] - s0[0], s1[1] - s0[1]], bw = 0.16;
  const scan = (u: number) => {
    const cx = s0[0] + span[0] * u, cy = s0[1] + span[1] * u;
    grad.setAttribute("x1", (cx - span[0] * bw).toFixed(2));
    grad.setAttribute("y1", (cy - span[1] * bw).toFixed(2));
    grad.setAttribute("x2", (cx + span[0] * bw).toFixed(2));
    grad.setAttribute("y2", (cy + span[1] * bw).toFixed(2));
  };
  scan(-1);

  // ---- callouts: an overlay in the drawing's units (percentages, so it scales with the picture) ----
  const tags = CALLOUTS.map((c) => {
    const x = c.at[0], y = c.at[1] + SHIFT, end = c.to + SHIFT, side = end < y ? "up" : "down";
    const co = document.createElement("div");
    co.className = "pco";
    co.setAttribute("aria-hidden", "true");
    co.style.setProperty("--d", `${c.d}ms`);
    const s = el("svg", { class: "pco__svg", viewBox: `0 0 ${VB.w} ${VB.h}`, preserveAspectRatio: "xMidYMid slice", fill: "none" });
    co.append(s);
    el("path", { class: "pco__line", d: `M${x} ${y}V${end}`, pathLength: 1 }, s);
    el("rect", { class: "pco__node pco__node--near", x: x - 3, y: y - 3, width: 6, height: 6 }, s);
    el("rect", { class: "pco__node pco__node--far", x: x - 3, y: end - 3, width: 6, height: 6 }, s);
    const tag = document.createElement("span");
    tag.className = `pco__tag pco__tag--${side}`;
    tag.style.left = `${(x / VB.w) * 100}%`;
    tag.style.top = `${((end + (side === "down" ? 10 : -10)) / VB.h) * 100}%`;
    tag.textContent = c.text;
    co.append(tag);
    co.dataset.depth = c.part === "mid" ? "under-top" : "callouts";
    stage.append(co);
    return { co, tag, text: c.text, part: c.part, delay: (c.d + 520) / 1000 };
  });
  scope.add(() => tags.forEach(({ co, tag }) => {
    gsap.killTweensOf(tag);
    co.remove();
  }));

  // ---- pose: per node, e = 0 closed (stacked), 1 open (exploded); y offsets from the drawing ----
  const offset = { top: 0, mid: 0, low: 0, rack: 0 };
  const pose = (e: { top: number; mid: number; low: number }) => {
    (["top", "mid", "low"] as const).forEach((k) => (offset[k] = closed[k] + (-OPEN[k] - closed[k]) * e[k]));
    top.setAttribute("transform", `translate(0 ${offset.top.toFixed(2)})`);
    mid.setAttribute("transform", `translate(0 ${offset.mid.toFixed(2)})`);
    low.setAttribute("transform", `translate(0 ${offset.low.toFixed(2)})`);
    // each guide runs from the rack up to its edge of the top node, wherever that is now
    guideLines.forEach((g) => g.p.setAttribute("d", `M${g.x.toFixed(2)} ${g.from.toFixed(2)}V${(g.to + offset.top).toFixed(2)}`));
    // the guides belong to the exploded view: they fade in as the stack opens (none on the closed stack)
    guides.setAttribute("opacity", clamp01(e.top * 1.6).toFixed(3));
    tags.forEach(({ co, part }) => (co.style.translate = `0 ${(offset[part] / VB.h) * 100}%`));
  };
  const CLOSED = { top: 0, mid: 0, low: 0 };
  pose(CLOSED);

  // ---- callouts on hover / focus: anywhere on the featured post, as on a /home-2 card ----
  const card = media.closest<HTMLElement>(".b-feat") ?? media;
  const show = scope.safe(() => {
    if (card.classList.contains("is-hover")) return;
    card.classList.add("is-hover");
    tags.forEach(({ tag, text, delay }) => scrambleOnce(tag, text, delay));
  });
  const hide = () => {
    card.classList.remove("is-hover");
    tags.forEach(({ tag, text }) => {
      gsap.killTweensOf(tag);
      tag.textContent = text;
    });
  };
  scope.on(card, "pointerenter", (e) => e.pointerType !== "touch" && show());
  scope.on(card, "pointerleave", (e) => e.pointerType !== "touch" && hide());
  scope.on(card, "focusin", show);
  scope.on(card, "focusout", (e) => !card.contains(e.relatedTarget as Node | null) && hide());
  if (!matches("(hover: hover)")) scope.on(stage, "click", () => (card.classList.contains("is-hover") ? hide() : show()));
  scope.add(() => card.classList.remove("is-hover", "is-playing"));

  // ---- the GPU tilt from /home-2: the parts become layers at different depths ----
  layerUp(scope, stage, svg, [
    [rack.closest(".iso-par")!, "rack"],
    [guides, "guides"],
    [low.closest(".iso-par")!, "low"],
    [mid.closest(".iso-par")!, "mid"],
    [top.closest(".iso-par")!, "top"],
  ]);
  initTilt(scope, card, stage);

  // ---- play while in view ----
  let raf = 0, playing = false, t0 = 0, hold = HOLD_FIRST;
  const tick = (now: number) => {
    const t = now - t0;
    const at = (k: number) => easeOutBack(clamp01((t - hold - k * STAGGER) / OPEN_MS));
    pose({ top: at(0), mid: at(1), low: at(2) });
    scan((t % 2600) / 2600);
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (playing) return;
    playing = true;
    card.classList.add("is-playing");
    t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (!playing) return;
    playing = false;
    card.classList.remove("is-playing");
    cancelAnimationFrame(raf);
    pose(CLOSED);
    scan(-1);
    hold = HOLD;
  };
  scope.add(() => cancelAnimationFrame(raf));
  scope
    .observe(
      new IntersectionObserver(([en]) => (en.intersectionRatio >= 0.4 ? play() : !en.isIntersecting && stop()), { threshold: [0, 0.4] }),
    )
    .observe(stage);
}

/**
 * Moves each part into its own <svg> layer (same viewBox and crop, so nothing shifts), stacked back to front
 * in a 3D-preserving wrapper with the callouts; the original <svg> keeps the background grid and the shared
 * gradients and masks (ids are document-wide, so the layers still use them). 3D depth can't work inside one
 * SVG, hence the split.
 */
function layerUp(scope: EffectScope, stage: HTMLElement, svg: SVGSVGElement, parts: [Element, string][]): void {
  const tilt = document.createElement("div");
  tilt.className = "feat__tilt";
  parts.forEach(([part, depth]) => {
    const layer = document.createElement("div");
    layer.className = "feat__layer";
    layer.dataset.depth = depth;
    const s = el("svg", { viewBox: svg.getAttribute("viewBox") ?? `0 0 ${VB.w} ${VB.h}`, preserveAspectRatio: "xMidYMid slice", fill: "none", class: "feat__svg", "aria-hidden": "true" });
    s.append(part);
    layer.append(s);
    tilt.append(layer);
  });
  // the callouts in front, except the lit node's, which rises behind the top node (just under its layer)
  const topLayer = tilt.querySelector<HTMLElement>('[data-depth="top"]');
  stage.querySelectorAll<HTMLElement>(".pco").forEach((co) => {
    if (co.dataset.depth === "under-top" && topLayer) tilt.insertBefore(co, topLayer);
    else tilt.append(co);
  });
  stage.append(tilt);
  scope.add(() => tilt.remove());
}

/** rem toward the viewer, per layer: the rack furthest, the top node nearest, the callouts in front (the lit
 * node's just behind the top node, which its line passes behind) */
const DEPTH: Record<string, number> = { rack: -3, guides: -1.5, low: 0, mid: 1.8, top: 3.8, callouts: 2.6, "under-top": 2.6 };
/** deg */
const MAX_Y = 10, MAX_X = 7;

/**
 * /home-2's GPU hover tilt (modules/home-classic/effects/gpu/gpu-tilt.ts): near the drawing it turns a few
 * degrees toward the cursor, as a 3D object would, and its layers part in depth, so they slide past one
 * another as it turns. It eases in, follows the cursor with a soft lag, and settles flat when the cursor
 * moves away. Hit-testing uses the drawing's own box (not the tilted parts), so it never jitters. Mouse /
 * pen only.
 */
function initTilt(scope: EffectScope, host: HTMLElement, stage: HTMLElement): void {
  const tiltEl = stage.querySelector<HTMLElement>(".feat__tilt");
  if (!tiltEl || !matches("(hover: hover) and (pointer: fine)")) return;
  const layers = [...tiltEl.querySelectorAll<HTMLElement>("[data-depth]")];
  const cur = { x: 0, y: 0, s: 0 }, tgt = { x: 0, y: 0, s: 0 };
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  let raf = 0, last = 0, px: number | null = null, py: number | null = null;

  const apply = () => {
    if (cur.s < 0.001 && Math.abs(cur.x) < 0.001 && Math.abs(cur.y) < 0.001) {
      tiltEl.style.transform = ""; // at rest: flat, the art renders as drawn
      layers.forEach((l) => (l.style.transform = ""));
      return;
    }
    tiltEl.style.transform = `rotateX(${(-cur.y * MAX_X).toFixed(3)}deg) rotateY(${(cur.x * MAX_Y).toFixed(3)}deg)`;
    layers.forEach((l) => (l.style.transform = `translateZ(${((DEPTH[l.dataset.depth!] || 0) * cur.s).toFixed(3)}rem)`));
  };
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const k = 1 - Math.exp(-dt * 5.5); // a soft follow: about a tenth of the way a frame at 60 Hz
    let moving = false;
    (["x", "y", "s"] as const).forEach((p) => {
      cur[p] += (tgt[p] - cur[p]) * k;
      if (Math.abs(tgt[p] - cur[p]) > 0.0005) moving = true;
      else cur[p] = tgt[p];
    });
    apply();
    raf = moving ? requestAnimationFrame(step) : 0;
  };
  const run = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  };
  const aim = () => {
    if (px === null || py === null) return;
    const r = stage.getBoundingClientRect();
    const padX = r.width * 0.2, padY = r.height * 0.15;
    const near = px > r.left - padX && px < r.right + padX && py > r.top - padY && py < r.bottom + padY;
    if (near) {
      tgt.x = clamp((px - (r.left + r.width / 2)) / (r.width / 2 + padX));
      tgt.y = clamp((py - (r.top + r.height / 2)) / (r.height / 2 + padY));
      tgt.s = 1;
    } else tgt.x = tgt.y = tgt.s = 0;
    run();
  };
  scope.add(() => {
    cancelAnimationFrame(raf);
    tiltEl.style.transform = "";
    layers.forEach((l) => (l.style.transform = ""));
  });
  scope.on(host, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    px = e.clientX;
    py = e.clientY;
    aim();
  }, { passive: true });
  scope.on(host, "pointerleave", () => {
    px = py = null;
    tgt.x = tgt.y = tgt.s = 0;
    run();
  });
  scope.on(window, "scroll", aim, { passive: true });
}
