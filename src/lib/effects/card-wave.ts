import type { EffectScope } from "@/lib/effects/effect-scope";
import { clamp, smoothstep } from "@/lib/math/clamp";

/* The first home page's partner-card hover, now on the home page's Why and feature cards and the compare page's
   provider cards: a liquid lime wave rises in the hovered card.
   A small canvas under the tiles is filled pixel-by-pixel at 1/3 resolution and upscaled by the browser
   (bilinear), which keeps every edge soft. Per column the lime "surface" sits low in the card and swells
   into a crest under the cursor; layered sine ripples keep it moving like water, and soft vertical
   streaks echo the Figma glow. Cursor position and per-card intensity are eased every frame, so the
   crest glides between cards and fades in / out instead of snapping. */

const RES = 1 / 3;

interface TileRect {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  sx: number;
}

/** Every [data-wave-row] on the page (the Why cards, the feature cards) gets its own wave. */
export function initCardWave(scope: EffectScope): void {
  document.querySelectorAll<HTMLElement>("[data-wave-row]").forEach((row) => initRow(scope, row));
}

function initRow(scope: EffectScope, row: HTMLElement): void {
  const cv = row?.querySelector<HTMLCanvasElement>("[data-wave]");
  const ctx = cv?.getContext("2d");
  if (!cv || !ctx) return;
  const tiles = [...row.querySelectorAll<HTMLElement>("[data-wave-tile]")];
  const level = tiles.map(() => 0);
  const target = tiles.map(() => 0);
  const m = { x: 0, y: 0, tx: 0, ty: 0, fresh: true };
  let W = 0, H = 0, img: ImageData | null = null, rects: TileRect[] = [], raf = 0, last = 0;

  const paint = (time: number) => {
    if (!img) return;
    const data = img.data;
    data.fill(0);
    const t = scope.reduceMotion ? 0 : time;
    rects.forEach((r, k) => {
      const I = level[k];
      if (I < 0.003) return;
      const tw = r.x1 - r.x0, th = r.y1 - r.y0;
      const mx = m.x * r.sx, my = m.y * r.sx;
      const cy = clamp((my - r.y0) / th, 0, 1);
      const crest = clamp(1.12 - cy, 0.52, 0.97); // crest reaches up towards the cursor
      const base = 0.4, F = 0.3 * th, sig = 0.3 * tw;
      for (let x = r.x0; x < r.x1; x++) {
        const u = (x + 0.5) / r.sx; // css-px coordinate → stable ripple phase
        const dx = (x + 0.5 - mx) / sig;
        const g = Math.exp(-0.5 * dx * dx);
        const streak = 0.5 + 0.5 * Math.sin(u * 0.075 + 1.7 * Math.sin(u * 0.011 + t * 0.35));
        const ripple = 0.045 * Math.sin(u * 0.018 + t * 1.7)
          + 0.03 * Math.sin(u * 0.041 - t * 1.25 + 1.3)
          + 0.02 * Math.sin(u * 0.007 + t * 0.6);
        const S = (base + (crest - base) * g + ripple * (0.6 + 0.4 * g) + 0.03 * (streak - 0.5)) * th;
        const sh = 0.8 + 0.2 * streak;
        for (let y = r.y0; y < r.y1; y++) {
          const d = r.y1 - (y + 0.5); // height above the card bottom
          const edge = smoothstep(S - F, S + 0.5 * F, d); // 0 = deep in the wave, 1 = above it
          const a = (1 - edge) * sh * I; // runs flush to the card base, no gap
          if (a <= 0.002) continue;
          const i = (y * W + x) * 4;
          data[i] = 200 + 30 * edge;
          data[i + 1] = 244 + 4 * edge;
          data[i + 2] = 8 + 90 * edge;
          data[i + 3] = a * 242;
        }
      }
    });
    ctx.putImageData(img, 0, 0);
  };

  const size = () => {
    const cw = row.clientWidth, ch = row.clientHeight;
    W = Math.max(1, Math.round(cw * RES));
    H = Math.max(1, Math.round(ch * RES));
    cv.width = W;
    cv.height = H;
    img = ctx.createImageData(W, H);
    const sx = W / cw, sy = H / ch;
    const o = row.getBoundingClientRect(), k = cw / (o.width || 1);
    rects = tiles.map((t) => {
      const r = t.getBoundingClientRect(), l = (r.left - o.left) * k, tp = (r.top - o.top) * k;
      return { x0: Math.ceil(l * sx), x1: Math.floor((l + r.width * k) * sx), y0: Math.ceil(tp * sy), y1: Math.floor((tp + r.height * k) * sy), sx };
    });
    paint(last / 1000);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const kPos = 1 - Math.exp(-dt * 4.5), kLvl = 1 - Math.exp(-dt * 5);
    m.x += (m.tx - m.x) * kPos;
    m.y += (m.ty - m.y) * kPos;
    let busy = Math.abs(m.tx - m.x) > 0.3 || Math.abs(m.ty - m.y) > 0.3;
    level.forEach((v, k) => {
      level[k] = v + (target[k] - v) * kLvl;
      if (Math.abs(target[k] - level[k]) > 0.002 || target[k] > 0) busy = true;
    });
    paint(now / 1000);
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  scope.add(() => cancelAnimationFrame(raf));

  const local = (e: PointerEvent) => {
    const r = row.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (row.clientWidth / r.width), y: (e.clientY - r.top) * (row.clientHeight / r.height) };
  };
  tiles.forEach((tile, k) => {
    scope.on(tile, "pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      const p = local(e);
      m.tx = p.x;
      m.ty = p.y;
      if (m.fresh) {
        // first entry: start under the cursor
        m.x = p.x;
        m.y = p.y;
        m.fresh = false;
      }
      target.fill(0);
      target[k] = 1;
      wake();
    });
  });
  scope.on(row, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const p = local(e);
    m.tx = p.x;
    m.ty = p.y;
    wake();
  });
  scope.on(row, "pointerleave", () => {
    target.fill(0);
    m.fresh = true;
    wake();
  });

  size();
  scope.on(window, "resize", size);
  document.fonts?.ready.then(() => {
    if (!scope.disposed) size();
  });
}
