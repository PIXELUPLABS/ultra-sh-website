import type { EffectScope } from "@/lib/effects/effect-scope";
import { clamp01, smooth } from "@/lib/math/clamp";
import { createSvgElement } from "@/lib/svg/create-svg-element";
import { WHY_PART_ORDER, WHY_PART_RISE, type WhyPart } from "../../data/why";
import type { WhyPartsChannel } from "../../lib/why-parts-channel";
import { FRAME_H, inlinePiece, pieceGeometry, raisePiece } from "./art-geometry";
import { buildGhost, type Ghost } from "./part-ghost";
import { createWhyCallouts } from "./why-callouts";
import { initWhyFans } from "./why-fans";

/* "Why Ultra" server drawing: one part of the server per point, lifted out and lit as you read it.
   - Point 1 (Hosts): the three CPU coolers rise; their fins light up one after another and the top face
     pulses, like the chip and heatsink on the problem cards.
   - Point 2 (VMs): the RAM sticks slide up out of their slots one by one, bank by bank, and a light runs
     along them.
   - Point 3 (People): the six fans rise one after another and spin faster; the footprint each leaves on
     the board lights up lime and glows (the blades stay grey).
   A lifted cooler or fan leaves a dashed lime outline where it sat, with guides down its corners (the
   "exploded drawing" of the problem cards), and each point's part gets a 14px callout pointing left.
   The three parts' 0–1 lift arrives on the channel as the section scrolls (effects/why/why-points.ts);
   before anything arrives (no motion) the drawing stays as designed. */

interface PartItem {
  spans: HTMLElement[];
  ghost?: Ghost;
  /** RAM: the sticks, slid up in turn */
  sticks?: SVGGElement[];
  /** RAM: frame units per svg unit */
  k?: number;
  /** its own 0–1 progress (staggered within its part) */
  p?: number;
}

/** Item k of K starts a little after item k-1: S is the share of the run spent waiting for the last one. */
const stagger = (p: number, k: number, K: number, S: number) => smooth(clamp01((p - (K > 1 ? k / (K - 1) : 0) * S) / (1 - S)));

export function initWhyArt(scope: EffectScope, channel: WhyPartsChannel): void {
  const art = document.querySelector<HTMLElement>("[data-art]");
  if (!art) return;

  const parts: Record<WhyPart, PartItem[]> = { cpu: [], ram: [], fan: [] };
  art.querySelectorAll<HTMLElement>("[data-part]").forEach((s) => {
    const list = parts[s.dataset.part as WhyPart];
    const i = +s.dataset.i!;
    (list[i] ||= { spans: [] }).spans.push(s);
  });
  const lift = [0, 0, 0];
  const lit: Record<WhyPart, boolean> = { cpu: false, ram: false, fan: false };
  scope.add(() =>
    Object.values(parts).forEach((list) =>
      list.forEach((it) =>
        it?.spans.forEach((s) => {
          s.classList.remove("is-lit");
          s.style.removeProperty("translate");
        }),
      ),
    ),
  );

  const addGhost = (item: PartItem, name: WhyPart, withBase: boolean) => {
    buildGhost(scope, item.spans[0], WHY_PART_RISE[name], withBase, () => lit[name])
      .then((ghost) => {
        if (!ghost) return;
        item.ghost = ghost;
        paint();
      })
      .catch(() => {});
  };

  // CPU coolers: the fins overlay is split into its eleven fin lines (they light up in turn); the top
  // face is tagged (it pulses)
  parts.cpu.forEach((item) => {
    if (!item) return;
    addGhost(item, "cpu", false);
    item.spans.forEach((span) =>
      inlinePiece(scope, span)
        .then((svg) => {
          svg.querySelectorAll("path").forEach((p) => {
            if (/^#e2f663$/i.test(p.getAttribute("fill") || "")) p.classList.add("why-top");
            if (p.getAttribute("fill")) return;
            const d = p.getAttribute("d") || "";
            const subs = d.split(/(?=M)/).filter((s) => s.trim());
            if (subs.length < 4) return;
            subs.forEach((sd, j) => {
              const f = p.cloneNode(false) as SVGPathElement;
              f.setAttribute("d", sd);
              f.classList.add("why-fin");
              f.style.setProperty("--j", String(j));
              p.before(f);
            });
            p.remove();
          });
        })
        .catch(() => {}),
    );
  });

  // RAM: each bank's sticks (runs of three faces, or a nested group) become groups that slide up in turn
  parts.ram.forEach((item) => {
    if (!item) return;
    const span = item.spans[0];
    inlinePiece(scope, span)
      .then((svg) => {
        const root = svg.querySelector("g") || svg;
        const sticks: SVGGElement[] = [];
        let run: Element[] = [];
        const flush = () => {
          if (!run.length) return;
          const g = createSvgElement("g");
          run[0].before(g);
          run.forEach((n) => g.appendChild(n));
          sticks.push(g);
          run = [];
        };
        [...root.children].forEach((n) => {
          if (n.tagName.toLowerCase() === "g") {
            flush();
            sticks.push(n as SVGGElement);
            return;
          }
          run.push(n);
          if (run.length === 3) flush();
        });
        flush();
        sticks.forEach((g, j) => {
          g.classList.add("ram-stick");
          g.style.setProperty("--j", String(j));
        });
        item.sticks = sticks;
        item.k = pieceGeometry(span).svgBox.h / svg.viewBox.baseVal.height;
        paint();
      })
      .catch(() => {});
  });

  parts.fan.forEach((item) => {
    if (item) addGhost(item, "fan", true);
  });

  const callouts = createWhyCallouts(scope, art);

  /* ---------- paint: lift every part to its point's progress ---------- */
  function paint() {
    WHY_PART_ORDER.forEach((name, pi) => {
      const p = lift[pi], list = parts[name].filter(Boolean), K = list.length;
      // lit: the glow (CSS) runs while the part is up; a little hysteresis so it never flickers
      const on = lit[name] ? p > 0.35 : p > 0.6;
      if (on !== lit[name]) {
        lit[name] = on;
        list.forEach((it) => {
          it.spans.forEach((s) => s.classList.toggle("is-lit", on));
          if (it.ghost) it.ghost.el.classList.toggle("is-lit", on);
        });
      }
      list.forEach((it, k) => {
        if (name === "ram") {
          const bp = stagger(p, k, K, 0.3);
          it.p = bp;
          if (it.sticks) {
            const n = it.sticks.length;
            it.sticks.forEach((g, j) => {
              const e = stagger(bp, j, n, 0.55);
              g.setAttribute("transform", e > 0.001 ? `translate(0 ${((-WHY_PART_RISE.ram * e) / it.k!).toFixed(2)})` : "");
            });
          }
          return;
        }
        const e = stagger(p, k, K, name === "fan" ? 0.45 : 0.25);
        it.p = e;
        it.spans.forEach((s) => raisePiece(s, WHY_PART_RISE[name] * e));
        if (it.ghost) {
          it.ghost.el.style.opacity = e.toFixed(3);
          it.ghost.guides.forEach(({ y, line }) => line.setAttribute("y1", (y - it.ghost!.rise * e).toFixed(2)));
        }
      });
    });
    callouts.list.forEach((c) => {
      const it = parts[c.part][c.i];
      const e = it ? it.p || 0 : 0;
      c.co.style.translate = e > 0.001 ? `0 ${((-(WHY_PART_RISE[c.part] * e) / FRAME_H) * 100).toFixed(3)}%` : "";
      callouts.show(c, c.on ? e > 0.7 : e > 0.94);
    });
  }
  scope.add(
    channel.subscribe((d) => {
      for (let i = 0; i < 3; i++) lift[i] = clamp01(+d[i] || 0);
      paint();
    }),
  );

  /* ---------- fans: always turning while on screen ---------- */
  let onScreen = false;
  const kick = initWhyFans(
    scope,
    art,
    { lit: () => lit.fan, lift: (i) => parts.fan[i]?.p || 0 },
    () => onScreen,
  );
  scope
    .observe(
      new IntersectionObserver(([en]) => {
        onScreen = en.isIntersecting;
        art.classList.toggle("is-playing", onScreen && !scope.reduceMotion);
        if (onScreen) kick();
      }),
    )
    .observe(art);
  scope.add(() => art.classList.remove("is-playing"));
}
