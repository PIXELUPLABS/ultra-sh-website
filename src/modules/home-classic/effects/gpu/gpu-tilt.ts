import type { EffectScope } from "@/lib/effects/effect-scope";

/* Hover tilt (mouse / pen only): near the drawing it turns a few degrees toward the cursor, as a 3D
   object would, and its layers part in depth (shroud nearest, base furthest), so they slide past one
   another as it turns. It eases in, follows the cursor with a little lag, and settles flat when the
   cursor moves away. Hit-testing uses the figure's own box (not the tilted parts), so it never jitters. */

/** rem toward the viewer, per layer */
const DEPTH: Record<string, number> = { base: -3, plate: -1.2, fins: 0.6, pipes: 2.2, shroud: 4.6, callouts: 1.6 };
/** deg */
const MAX_Y = 11, MAX_X = 8;

export function initGpuTilt(scope: EffectScope, fig: HTMLElement): void {
  const tiltEl = fig.querySelector<HTMLElement>(".gpu__tilt");
  const section = fig.closest<HTMLElement>("[data-gpu-section]") || fig.parentElement!;
  if (!tiltEl || scope.reduceMotion) return;
  const depths = [...fig.querySelectorAll<HTMLElement>("[data-depth]")];
  const cur = { x: 0, y: 0, s: 0 }, tgt = { x: 0, y: 0, s: 0 };
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  let traf = 0, tlast = 0, px: number | null = null, py: number | null = null;

  const apply = () => {
    if (cur.s < 0.001 && Math.abs(cur.x) < 0.001 && Math.abs(cur.y) < 0.001) {
      tiltEl.style.transform = ""; // at rest: no 3D layers, the art renders as drawn
      depths.forEach((d) => {
        d.style.transform = "";
      });
      return;
    }
    tiltEl.style.transform = `rotateX(${(-cur.y * MAX_X).toFixed(3)}deg) rotateY(${(cur.x * MAX_Y).toFixed(3)}deg)`;
    depths.forEach((d) => {
      d.style.transform = `translateZ(${((DEPTH[d.dataset.depth!] || 0) * cur.s).toFixed(3)}rem)`;
    });
  };
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - tlast) / 1000);
    tlast = now;
    const k = 1 - Math.exp(-dt * 7); // ~0.11 a frame at 60 Hz
    let moving = false;
    (["x", "y", "s"] as const).forEach((p) => {
      cur[p] += (tgt[p] - cur[p]) * k;
      if (Math.abs(tgt[p] - cur[p]) > 0.0005) moving = true;
      else cur[p] = tgt[p];
    });
    apply();
    traf = moving ? requestAnimationFrame(step) : 0;
  };
  const run = () => {
    if (!traf) {
      tlast = performance.now();
      traf = requestAnimationFrame(step);
    }
  };
  const aim = () => {
    if (px === null || py === null) return;
    const r = fig.getBoundingClientRect();
    const padX = r.width * 0.35, padY = r.height * 0.15;
    const near = px > r.left - padX && px < r.right + padX && py > r.top - padY && py < r.bottom + padY;
    if (near) {
      tgt.x = clamp((px - (r.left + r.width / 2)) / (r.width / 2 + padX));
      tgt.y = clamp((py - (r.top + r.height / 2)) / (r.height / 2 + padY));
      tgt.s = 1;
    } else {
      tgt.x = tgt.y = tgt.s = 0;
    }
    run();
  };
  scope.add(() => {
    cancelAnimationFrame(traf);
    tiltEl.style.transform = "";
    depths.forEach((d) => {
      d.style.transform = "";
    });
  });
  scope.on(
    section,
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
      aim();
    },
    { passive: true },
  );
  scope.on(section, "pointerleave", () => {
    px = py = null;
    tgt.x = tgt.y = tgt.s = 0;
    run();
  });
  // the page can scroll under a still cursor (the section is pinned while it plays): re-aim then too
  scope.on(window, "scroll", aim, { passive: true });
}
