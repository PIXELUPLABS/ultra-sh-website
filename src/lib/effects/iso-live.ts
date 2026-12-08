import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { clamp01 } from "@/lib/math/clamp";
import { easeOutBack } from "@/lib/math/easing";
import { gsap } from "@/lib/motion/gsap";
import { scrambleOnce } from "@/lib/motion/scramble";

const NS = "http://www.w3.org/2000/svg";
const LIME = "#E2F663";
/** the part that lifts, first match: a lid, a chat bubble, a lime core */
const LIFT = [".iso-lid", ".iso-core--bubble", ".iso-core"];
/** what the scan light sweeps */
const SCAN = [".iso-board"];
/** what shows the callouts while hovered: the home rows' illustration itself, the company's whole card */
const HOSTS = ".hp-diff__art, .co-value, .co-net";
/** how long the assembly takes before the live motion starts (s) */
const ASSEMBLED = 2.3;
/** one sweep of the scan light (ms) */
const SCAN_MS = 2600;

export interface IsoLive {
  /** the art came into view for the first time; it plays once assembled (`assembly` s, 0 for none) */
  entered(assembly?: number): void;
  /** the art is on screen or not */
  visible(on: boolean): void;
}

const first = (svg: SVGSVGElement, sels: string[]) => {
  for (const s of sels) {
    const el = svg.querySelector<SVGGraphicsElement>(s);
    if (el) return el;
  }
  return null;
};

/**
 * The /home-2 problem cards' motion on an inlined isometric illustration (lib/effects/iso-art.ts):
 *  - while in view, once assembled, the top part springs up (ease-out-back) and holds, its guide lines
 *    stretching with it; it drops back unseen once the art is fully off screen, so it plays again;
 *  - a lime scan light sweeps along the board again and again (a lime copy of the board, masked by a
 *    moving gradient band); the art's own lights, signals and pulses keep running (its page's CSS);
 *  - the callouts show only while the card is hovered or focused (a tap toggles them on touch), and only
 *    once the art has assembled and lifted, so they always come last: the near node pops, the line draws
 *    out, the end node pops and the label scrambles in; all go on leaving.
 */
export function initIsoLive(scope: EffectScope, wrap: HTMLElement, svg: SVGSVGElement): IsoLive {
  const vb = svg.viewBox.baseVal;
  const rise = parseFloat(wrap.dataset.isoRise || "8");

  // ---- lift: the part (and what rides on it) moves by --up × --rise; the guides stretch to keep up ----
  const lift = first(svg, LIFT);
  const riders = [lift, ...svg.querySelectorAll<SVGElement>(".iso-callout--lid")].filter((e): e is SVGGraphicsElement => !!e);
  const glow = lift?.previousElementSibling?.classList.contains("iso-glow") ? lift.previousElementSibling : null;
  if (glow) riders.push(glow as SVGGraphicsElement);
  riders.forEach((r) => r.classList.add("iso-live-up"));
  wrap.style.setProperty("--rise", String(rise));
  svg.querySelectorAll<SVGGraphicsElement>(".iso-guides").forEach((g) => {
    const h = g.getBBox().height;
    if (h > 0) {
      g.classList.add("iso-live-guides");
      g.style.setProperty("--gk", ((h + rise) / h - 1).toFixed(4));
    }
  });

  // ---- scan: a lime copy of the board under a gradient band that sweeps along its long diagonal ----
  let scan: ((u: number) => void) | null = null;
  const board = first(svg, SCAN);
  if (board) {
    const uid = `isoscan${Math.random().toString(36).slice(2, 8)}`;
    const defs = svg.querySelector("defs") || svg.insertBefore(document.createElementNS(NS, "defs"), svg.firstChild);
    const grad = document.createElementNS(NS, "linearGradient");
    grad.id = `${uid}g`;
    grad.setAttribute("gradientUnits", "userSpaceOnUse");
    [[0, 0], [0.5, 1], [1, 0]].forEach(([o, a]) => {
      const st = document.createElementNS(NS, "stop");
      st.setAttribute("offset", String(o));
      st.setAttribute("stop-color", "#fff");
      st.setAttribute("stop-opacity", String(a));
      grad.append(st);
    });
    const mask = document.createElementNS(NS, "mask");
    mask.id = `${uid}m`;
    mask.setAttribute("maskUnits", "userSpaceOnUse");
    const mr = document.createElementNS(NS, "rect");
    [["x", -vb.width], ["y", -vb.height], ["width", vb.width * 3], ["height", vb.height * 3]].forEach(([k, v]) => mr.setAttribute(String(k), String(v)));
    mr.setAttribute("fill", `url(#${uid}g)`);
    mask.append(mr);
    defs.append(grad, mask);
    // the copy: no classes (so no page animation replays on it), every stroke lime, fills a faint lime
    const copy = board.cloneNode(true) as SVGGElement;
    [copy, ...copy.querySelectorAll<SVGElement>("*")].forEach((n) => {
      n.removeAttribute("class");
      n.removeAttribute("id");
      if (n.tagName === "text") return n.remove();
      const st = n.getAttribute("stroke"), fl = n.getAttribute("fill");
      if (st && st !== "none") {
        n.setAttribute("stroke", LIME);
        n.setAttribute("stroke-opacity", "0.9");
      }
      if (fl && fl !== "none" && !fl.startsWith("url")) {
        n.setAttribute("fill", LIME);
        n.setAttribute("fill-opacity", "0.12");
      }
    });
    copy.setAttribute("class", "iso-live-scan");
    copy.setAttribute("mask", `url(#${uid}m)`);
    copy.setAttribute("aria-hidden", "true");
    board.after(copy);
    const b = board.getBBox();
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
    scope.add(() => {
      copy.remove();
      grad.remove();
      mask.remove();
    });
  }

  // ---- callouts: on hover / focus (tap on touch) ----
  const host = wrap.closest<HTMLElement>(HOSTS) ?? wrap;
  const groups = [...svg.querySelectorAll<SVGGElement>(".iso-callout")];
  groups.forEach((g, i) => g.style.setProperty("--c", String(i)));
  // labels that are real text scramble in: SVG <text> in the art, or the HTML tags beside it (the company
  // values). Labels drawn as outlines (paths) only fade in, as scrambling would replace their glyphs
  const labels: { el: Element; text: string; delay: number }[] = [];
  const svgLabels = groups.map((g) => g.querySelector("text.iso-callout__label")).filter((l): l is SVGTextElement => !!l?.textContent?.trim());
  svgLabels.forEach((l, i) => labels.push({ el: l, text: l.textContent ?? "", delay: 0.5 + i * 0.15 }));
  const htmlTags = [...(wrap.parentElement?.querySelectorAll<HTMLElement>(".co-value__tag") ?? [])];
  htmlTags.filter((t) => t.textContent?.trim()).forEach((t, i) => {
    t.style.setProperty("--c", String(i));
    labels.push({ el: t, text: t.textContent ?? "", delay: 0.5 + i * 0.15 });
  });
  // the callouts come last: only once the art has assembled and its top part has lifted into place. A
  // hover before then is remembered, and they draw out the moment it's done
  let wanted = false, settled = false;
  const reveal = scope.safe(() => {
    if (!wanted || !settled || wrap.classList.contains("is-callouts")) return;
    wrap.classList.add("is-callouts");
    labels.forEach(({ el, text, delay }) => scrambleOnce(el as HTMLElement, text, delay));
  });
  const show = () => {
    wanted = true;
    reveal();
  };
  const hide = () => {
    wanted = false;
    wrap.classList.remove("is-callouts");
    labels.forEach(({ el, text }) => {
      gsap.killTweensOf(el);
      el.textContent = text;
    });
  };
  scope.on(host, "pointerenter", (e) => {
    if (e.pointerType !== "touch") show();
  });
  scope.on(host, "pointerleave", (e) => {
    if (e.pointerType !== "touch") hide();
  });
  scope.on(host, "focusin", show);
  scope.on(host, "focusout", (e) => {
    if (!host.contains(e.relatedTarget as Node | null)) hide();
  });
  if (!matches("(hover: hover)")) {
    scope.on(wrap, "click", () => (wrap.classList.contains("is-callouts") ? hide() : show()));
  }

  // ---- play: lift and scan while on screen, once assembled ----
  let raf = 0, playing = false, onScreen = false, ready = false, t0 = 0, readyTimer = 0, settleTimer = 0;
  const tick = (now: number) => {
    const t = now - t0;
    wrap.style.setProperty("--up", easeOutBack(clamp01((t - 60) / 750)).toFixed(4));
    scan?.((t % SCAN_MS) / SCAN_MS);
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (playing || !ready || !onScreen) return;
    playing = true;
    t0 = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    wrap.style.setProperty("--up", "0");
    scan?.(-1);
  };
  scope.add(() => {
    cancelAnimationFrame(raf);
    clearTimeout(readyTimer);
    clearTimeout(settleTimer);
    hide();
    wrap.style.removeProperty("--up");
    wrap.style.removeProperty("--rise");
  });

  return {
    entered(assembly = ASSEMBLED) {
      readyTimer = window.setTimeout(() => {
        ready = true;
        play();
        // the lift takes 0.06 + 0.75 s (ease-out-back, with its overshoot): the callouts follow it
        settleTimer = window.setTimeout(() => {
          settled = true;
          reveal();
        }, 850);
      }, assembly * 1000);
    },
    visible(on) {
      onScreen = on;
      if (on) play();
      else stop();
    },
  };
}
