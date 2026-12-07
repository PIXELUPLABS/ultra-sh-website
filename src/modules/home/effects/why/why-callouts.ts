import type { EffectScope } from "@/lib/effects/effect-scope";
import { gsap } from "@/lib/motion/gsap";
import { scrambleOnce } from "@/lib/motion/scramble";
import { WHY_CALLOUTS, WHY_PART_RISE, type WhyCallout } from "../../data/why";
import { FRAME_H, FRAME_W } from "./art-geometry";

/* Callouts: one per point, 14px, pointing left into the black beside the text. A white 1px line from a
   lime node on the part to a lime node further left, the label beyond it. They draw in once the part is
   up and fold away as it settles; each rides up with its part. */

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(4)}%`;

export interface Callout extends WhyCallout {
  co: HTMLDivElement;
  tag: HTMLSpanElement;
  near: HTMLElement;
  drop: HTMLElement;
  /** the label row: line, far node and label */
  row: HTMLElement[];
  on: boolean;
}

export interface WhyCallouts {
  list: Callout[];
  show(c: Callout, on: boolean): void;
}

export function createWhyCallouts(scope: EffectScope, art: HTMLElement): WhyCallouts {
  const list: Callout[] = WHY_CALLOUTS.map((c) => {
    const co = document.createElement("div");
    co.className = "why-co";
    co.setAttribute("aria-hidden", "true");
    const [x, y] = c.at;
    // the lines are 1px elements (crisp at every size): a drop straight down from the part's node (only
    // when the label row has to sit lower, see placeRow), then the line out to the left
    const drop = document.createElement("i");
    drop.className = "why-co__drop";
    Object.assign(drop.style, { left: pct(x, FRAME_W), top: pct(y, FRAME_H), height: "0%" });
    co.appendChild(drop);
    const line = document.createElement("i");
    line.className = "why-co__line";
    Object.assign(line.style, { left: pct(c.to, FRAME_W), width: pct(x - c.to, FRAME_W), top: pct(y, FRAME_H) });
    co.appendChild(line);
    const node = (cx: number, cls: string) => {
      const s = document.createElement("i");
      s.className = `why-co__node ${cls}`;
      s.style.left = pct(cx, FRAME_W);
      s.style.top = pct(y, FRAME_H);
      co.appendChild(s);
      return s;
    };
    const near = node(x, "why-co__node--near");
    const far = node(c.to, "why-co__node--far");
    const tag = document.createElement("span");
    tag.className = "why-co__tag";
    tag.style.left = pct(c.to - 10, FRAME_W);
    tag.style.top = pct(y, FRAME_H);
    tag.textContent = c.text;
    co.appendChild(tag);
    art.appendChild(co);
    scope.add(() => co.remove());
    return { ...c, co, tag, near, row: [line, far, tag], drop, on: false };
  });

  /* Keep each callout clear of the sticky nav. The section is held centred on screen, so a window wider
     than the design (16:9 and up) crops the top of the drawing, and labels lifted with their parts can
     land under the nav. Only then: the node slides down its part (up to `room` units, still on the same
     face), and if the label still needs to go lower, the row drops below the nav with a short leader
     down from the node. Measured when a callout opens (the drawing is held still then) and on resize;
     at the design's 16:10 nothing moves. */
  const nav = document.querySelector<HTMLElement>(".nav");
  const placeRow = (c: Callout) => {
    const r = art.getBoundingClientRect(), k = r.width / FRAME_W;
    if (!k) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
    const navH = nav ? nav.offsetHeight : 0;
    // frame y (at rest) that lands at window y `px` once the part is up
    const at = (px: number) => (px - r.top) / k + WHY_PART_RISE[c.part];
    const y = c.at[1];
    const nodeY = y + Math.max(0, Math.min(c.room || 0, at(navH + 1.2 * rem) - y));
    const rowY = Math.max(nodeY, Math.min(nodeY + 160, at(navH + Math.max(24, 2.4 * rem))));
    c.near.style.top = pct(nodeY, FRAME_H);
    c.drop.style.top = pct(nodeY, FRAME_H);
    c.drop.style.height = pct(rowY - nodeY, FRAME_H);
    c.row.forEach((e) => {
      e.style.top = pct(rowY, FRAME_H);
    });
    c.co.classList.toggle("has-drop", rowY - nodeY > 0.5);
  };

  // the drawing's scale against its 2012-unit frame (css sizes the labels with it on tablet / phone) and
  // the room each label has left of its far node before the section's edge (it wraps beyond that)
  const sizeCallouts = () => {
    const w = art.offsetWidth;
    if (!w) return;
    art.style.setProperty("--art-k", (w / FRAME_W).toFixed(4));
    list.forEach((c) => {
      const room = art.offsetLeft + ((c.to - 10) / FRAME_W) * w - 8;
      c.tag.style.setProperty("--tag-max", `${Math.max(40, Math.round(room))}px`);
      if (c.on) placeRow(c);
    });
  };
  sizeCallouts();
  scope.observe(new ResizeObserver(sizeCallouts)).observe(art);
  scope.add(() => art.style.removeProperty("--art-k"));

  const show = scope.safe((c: Callout, on: boolean) => {
    if (c.on === on) return;
    c.on = on;
    if (on) placeRow(c);
    c.co.classList.toggle("is-on", on);
    gsap.killTweensOf(c.tag);
    if (on && !scope.reduceMotion) scrambleOnce(c.tag, c.text, 0.5);
    else c.tag.textContent = c.text;
  });
  scope.add(() => list.forEach((c) => gsap.killTweensOf(c.tag)));

  return { list, show };
}
