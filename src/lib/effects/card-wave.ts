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
  /** the card's own box in the row (css px), for clipping */
  box: { l: number; t: number; r: number; b: number };
}

/** Every [data-wave-row] on the page (the Why cards, the feature cards) gets its own wave. A card that is both the row
    and its tile (the home page's billing cards) has a canvas of its own: the card's overflow holds the colour in, with
    no clip to keep in step, and a card the pointer leaves clears fast, so only the hovered one reads as lit. */
export function initCardWave(scope: EffectScope): void {
  document.querySelectorAll<HTMLElement>("[data-wave-row]").forEach((row) => initRow(scope, row));
}

function initRow(scope: EffectScope, row: HTMLElement): void {
  const cv = row?.querySelector<HTMLCanvasElement>("[data-wave]");
  const ctx = cv?.getContext("2d");
  if (!cv || !ctx) return;
  const own = row.matches("[data-wave-tile]");
  const tiles = own ? [row] : [...row.querySelectorAll<HTMLElement>("[data-wave-tile]")];
  const fall = own ? 16 : 5;
  const level = tiles.map(() => 0);
  const target = tiles.map(() => 0);
  const m = { x: 0, y: 0, tx: 0, ty: 0, fresh: true };
  let lastClip = "";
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
          // neighbouring cards' patches overlap by their padding: the stronger pixel wins (a card fading out
          // must not paint its faint edge over the lit one beside it)
          if (a * 242 <= data[i + 3]) continue;
          data[i] = 200 + 30 * edge;
          data[i + 1] = 244 + 4 * edge;
          data[i + 2] = 8 + 90 * edge;
          data[i + 3] = a * 242;
        }
      }
    });
    ctx.putImageData(img, 0, 0);
    if (own) return;
    // each card's patch runs a canvas pixel past its edges (so the upscaled, softened edge falls outside the
    // card); the canvas is clipped to the lit cards' own boxes, each one exactly, so the colour reaches their
    // edges, solid, and stops there. (One box around all the lit cards let a card that was fading out bleed
    // into its neighbour, and in a grid took in cards between them.)
    const boxes = rects
      .filter((_, k) => level[k] >= 0.003)
      .map(({ box: { l, t: bt, r, b } }) => `M${l.toFixed(2)} ${bt.toFixed(2)}H${r.toFixed(2)}V${b.toFixed(2)}H${l.toFixed(2)}Z`);
    // the clip is always set (it only changes): adding and dropping it as cards light up made the browser
    // rebuild the canvas's layer, which flickered for a frame or two
    if (boxes.length) {
      const clip = `path("${boxes.join(" ")}")`;
      if (clip !== lastClip) {
        cv.style.clipPath = clip;
        lastClip = clip;
      }
    }
  };

  const size = () => {
    const cw = row.clientWidth, ch = row.clientHeight;
    if (!own && !cv.style.clipPath) cv.style.clipPath = "inset(0 100% 0 0)"; // closed until a card lights up
    W = Math.max(1, Math.round(cw * RES));
    H = Math.max(1, Math.round(ch * RES));
    cv.width = W;
    cv.height = H;
    img = ctx.createImageData(W, H);
    const sx = W / cw, sy = H / ch;
    const o = row.getBoundingClientRect(), k = cw / (o.width || 1);
    rects = tiles.map((t) => {
      const r = t.getBoundingClientRect(), l = (r.left - o.left) * k, tp = (r.top - o.top) * k;
      const w = r.width * k, h = r.height * k;
      // rounded outward and a canvas pixel more each side (the clip trims it back to the card)
      return {
        x0: Math.max(0, Math.floor(l * sx) - 1), x1: Math.min(W, Math.ceil((l + w) * sx) + 1),
        y0: Math.max(0, Math.floor(tp * sy) - 1), y1: Math.min(H, Math.ceil((tp + h) * sy) + 1),
        sx, box: { l, t: tp, r: l + w, b: tp + h },
      };
    });
    paint(last / 1000);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const kPos = 1 - Math.exp(-dt * 4.5), kRise = 1 - Math.exp(-dt * 5), kFall = 1 - Math.exp(-dt * fall);
    m.x += (m.tx - m.x) * kPos;
    m.y += (m.ty - m.y) * kPos;
    let busy = Math.abs(m.tx - m.x) > 0.3 || Math.abs(m.ty - m.y) > 0.3;
    level.forEach((v, k) => {
      level[k] = v + (target[k] - v) * (target[k] < v ? kFall : kRise);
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
  scope.add(() => {
    cancelAnimationFrame(raf);
    cv.style.clipPath = "";
  });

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
  // the cards' boxes are measured, so measured again whenever the row or a card changes size after start-up
  // (text settling, the page's scale), and as the pointer comes into the row: a stale measure drew the wave
  // where a card used to be, outside the card it was hovering
  scope.on(row, "pointerenter", size);
  if (typeof ResizeObserver !== "undefined") {
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) { first = false; return; } // its first call reports the sizes just measured
      if (!scope.disposed) size();
    });
    ro.observe(row);
    tiles.forEach((t) => ro.observe(t));
    scope.add(() => ro.disconnect());
  }
}
