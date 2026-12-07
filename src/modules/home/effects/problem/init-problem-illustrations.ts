import type { EffectScope } from "@/lib/effects/effect-scope";
import { matches } from "@/lib/dom/media";
import { swapNode } from "@/lib/dom/restore";
import { clamp01 } from "@/lib/math/clamp";
import { easeInOutCubic, easeOutBack } from "@/lib/math/easing";
import { gsap } from "@/lib/motion/gsap";
import { scrambleOnce } from "@/lib/motion/scramble";
import { loadSvg } from "@/lib/svg/load-svg";
import { serializePath, type Point } from "@/lib/svg/path";
import { PROBLEM_ILLUSTRATIONS } from "../../data/problem-illustrations";
import { buildIllustration } from "./build-illustration";

/* Problem cards (P/001–P/003): illustration motion after the "ultra-unwatched-card" reference.
   - Playing (whenever the card is in view, no hover needed): the top part lifts a little (ease-out-back)
     with its guide lines stretching, and per card the fan spins, data pulses along the traces, the
     heatsink fins light in sequence, port lamps / DIMM LEDs blink, a scan light sweeps the board and the
     failed DIMM is pulled from its slot.
   - Callouts (only while the card is hovered or focused): straight horizontal leaders to the left or
     right in the Figma style (6px lime nodes, white 1px line, Plex Mono label). The near node pops, the
     line draws out, the end node pops and the label scrambles in; all reverse on hover-out.
   The Figma SVGs are inlined at runtime so their parts can move; the <img> stays as the fallback. */

const TAU = Math.PI * 2;
/** rad/s: about half a turn a second, slow enough to read every blade */
const FAN_SPEED = 3;

function setup(scope: EffectScope, pill: HTMLElement, svg: SVGSVGElement): void {
  const n = +pill.dataset.pill!, cfg = PROBLEM_ILLUSTRATIONS[n];
  const card = pill.closest<HTMLElement>(".pcard");
  const img = pill.querySelector("img");
  if (!cfg || !card || !img) return;
  const canHover = matches("(hover: hover) and (pointer: fine)");
  svg.removeAttribute("style");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.classList.add("pill__svg");
  scope.add(swapNode(img, svg));
  pill.setAttribute("role", "img");
  pill.setAttribute("aria-label", img.alt);
  scope.add(() => {
    pill.removeAttribute("role");
    pill.removeAttribute("aria-label");
    pill.classList.remove("is-live");
    pill.style.removeProperty("translate");
    card.classList.remove("is-hover", "is-playing");
  });

  const { lift, rise, guides, fan, scan, tags } = buildIllustration(n, pill, svg, cfg);
  scope.add(() => tags.forEach(({ co }) => co.remove()));
  const riders = tags.filter((t) => t.lifted).map((t) => t.co);

  // ---- pose: e = 0 at the Figma drawing, 1 = raised by `rise` ----
  const pose = (e: number) => {
    if (!lift) return;
    const up = rise * e;
    lift.setAttribute("transform", `translate(0 ${(-up).toFixed(2)})`);
    guides.forEach(({ copy }) => copy.setAttribute("transform", `translate(0 ${(-up).toFixed(2)})`));
    riders.forEach((co) => {
      co.style.translate = `0 ${(-up / 10).toFixed(3)}rem`;
    });
  };
  const spinFan = (angle: number) => {
    if (!fan) return;
    const { cx, cy, k } = fan, c = Math.cos(angle), s = Math.sin(angle);
    const m = ([x, y]: Point) => {
      const dx = x - cx, dy = y - cy;
      return `${(cx + c * dx - (s / k) * dy).toFixed(2)} ${(cy + k * s * dx + c * dy).toFixed(2)}`;
    };
    fan.blades.forEach(({ p, segs }) => p.setAttribute("d", serializePath(segs, m)));
  };

  pill.classList.add("is-live");

  // ---- keep the callout labels inside the card. Where a label would run past the card's edge (narrow
  //      screens), the drawing slides sideways just enough; if the set is wider than the card, it is
  //      centred. Measured with the labels where they sit when shown, and again on resize ----
  const art = pill.closest<HTMLElement>(".pcard__art") || pill.parentElement!;
  const fit = () => {
    pill.style.translate = "";
    const z = parseFloat(getComputedStyle(pill).zoom) || 1;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) * z;
    const pr = pill.getBoundingClientRect(), ar = art.getBoundingClientRect();
    let lo = pr.left, hi = pr.right;
    tags.forEach(({ tag }) => {
      const x = pr.left + parseFloat(tag.style.left) * rem, w = tag.getBoundingClientRect().width;
      if (tag.classList.contains("pco__tag--right")) hi = Math.max(hi, x + w);
      else lo = Math.min(lo, x - w);
    });
    const L = ar.left + 6, R = ar.right - 6;
    const dx = hi - lo > R - L ? (L + R - lo - hi) / 2 : lo < L ? L - lo : hi > R ? R - hi : 0;
    if (Math.abs(dx) > 0.5) pill.style.translate = `${(dx / z).toFixed(1)}px 0`;
  };
  fit();
  scope.on(window, "resize", fit);
  document.fonts?.ready.then(() => {
    if (!scope.disposed) fit();
  });

  // ---- callouts: hover / focus only ----
  const showCallouts = scope.safe(() => {
    if (card.classList.contains("is-hover")) return;
    card.classList.add("is-hover");
    if (scope.reduceMotion) return;
    tags.forEach(({ tag, text, delay }) => scrambleOnce(tag, text, delay));
  });
  const hideCallouts = () => {
    card.classList.remove("is-hover");
    tags.forEach(({ tag, text }) => {
      gsap.killTweensOf(tag);
      tag.textContent = text;
    });
  };
  // any mouse, trackpad or pen hovering the card (not gated on the primary pointer, so touch-screen
  // laptops work too); on touch, a tap on the drawing toggles them
  scope.on(card, "pointerenter", (ev) => {
    if (ev.pointerType !== "touch") showCallouts();
  });
  scope.on(card, "pointerleave", (ev) => {
    if (ev.pointerType !== "touch") hideCallouts();
  });
  scope.on(pill, "click", (ev) => {
    const pointerType = (ev as PointerEvent).pointerType;
    if (pointerType ? pointerType !== "touch" : canHover) return;
    if (card.classList.contains("is-hover")) hideCallouts();
    else showCallouts();
  });
  scope.on(card, "focusin", showCallouts);
  scope.on(card, "focusout", (ev) => {
    if (!card.contains(ev.relatedTarget as Node | null)) hideCallouts();
  });
  scope.add(() => tags.forEach(({ tag }) => gsap.killTweensOf(tag)));

  if (scope.reduceMotion) return; // reduced motion: the drawing stays as designed, nothing plays

  // ---- play while in view (one rAF loop for the lift, fan and scan; CSS runs the lights) ----
  let raf = 0, playing = false, t0 = 0, last = 0, e = 0, eFrom = 0, angle = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now - t0;
    e = eFrom + (1 - eFrom) * easeOutBack(clamp01((t - 60) / 750));
    pose(e);
    if (fan) {
      angle = (angle + FAN_SPEED * easeInOutCubic(Math.min(1, t / 1200)) * dt) % TAU;
      spinFan(angle);
    }
    if (scan) scan((t % 2600) / 2600);
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (playing) return;
    playing = true;
    card.classList.add("is-playing");
    t0 = last = performance.now();
    eFrom = e;
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    // only once the card is fully off screen, so snapping back is never seen
    if (!playing) return;
    playing = false;
    card.classList.remove("is-playing");
    cancelAnimationFrame(raf);
    raf = 0;
    e = 0;
    pose(0);
    if (scan) scan(-1);
  };
  scope.add(() => cancelAnimationFrame(raf));
  scope
    .observe(
      new IntersectionObserver(
        ([en]) => {
          if (en.intersectionRatio >= 0.4) play();
          else if (!en.isIntersecting) stop();
        },
        { threshold: [0, 0.4] },
      ),
    )
    .observe(pill);
}

export function initProblemIllustrations(scope: EffectScope): void {
  document.querySelectorAll<HTMLElement>("[data-pill]").forEach((pill) => {
    const src = pill.querySelector("img")?.getAttribute("src");
    if (!src) return;
    loadSvg(src)
      .then((svg) => {
        if (!scope.disposed) setup(scope, pill, svg);
      })
      .catch(() => {});
  });
}
