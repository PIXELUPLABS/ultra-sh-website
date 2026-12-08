import type { EffectScope } from "@/lib/effects/effect-scope";
import { hasFinePointer } from "@/lib/dom/media";
import { remPx } from "@/lib/dom/root-scale";

/* GPU side pattern: a soft lime glow that trails the cursor.
   The partner wave's recipe on a smaller scale: a canvas at 1/4 resolution, upscaled by the browser so
   every edge stays soft, holds one glow blob in the partner lime. Its rim wobbles with slow ripples so
   it moves like liquid; position and strength are eased every frame, so it glides after the cursor and
   fades in and out. Kept faint, under the pattern's top fade, so it reads as a glow, not a fill. */

const RES = 1 / 4;
const PEAK = 0.28;

export function initGpuSideGlow(scope: EffectScope): void {
  document.querySelectorAll<HTMLElement>("[data-side-glow]").forEach((host) => {
    const cv = host.querySelector<HTMLCanvasElement>(".side-glow");
    if (!cv || !cv.getContext || scope.reduceMotion || !hasFinePointer()) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const m = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0 };
    let W = 0, H = 0, img: ImageData | null = null, raf = 0, last = 0;

    const size = () => {
      W = Math.max(1, Math.round(host.clientWidth * RES));
      H = Math.max(1, Math.round(host.clientHeight * RES));
      cv.width = W;
      cv.height = H;
      img = ctx.createImageData(W, H);
    };
    const paint = (t: number) => {
      if (!img) return;
      const data = img.data;
      data.fill(0);
      if (m.a > 0.003) {
        const R0 = remPx() * 6 * RES, mx = m.x * RES, my = m.y * RES;
        const y0 = Math.max(0, Math.floor(my - R0 * 2.6)), y1 = Math.min(H, Math.ceil(my + R0 * 2.6));
        for (let y = y0; y < y1; y++) {
          for (let x = 0; x < W; x++) {
            const dx = x + 0.5 - mx, dy = y + 0.5 - my, th = Math.atan2(dy, dx);
            const R = R0 * (1 + 0.1 * Math.sin(3 * th + t * 1.3) + 0.06 * Math.sin(5 * th - t * 0.9) + 0.05 * Math.sin(t * 0.7));
            const q = Math.hypot(dx, dy) / R;
            const a = m.a * PEAK * Math.exp(-0.5 * q * q * 2.2);
            if (a <= 0.002) continue;
            const e = Math.min(1, q / 1.6), i = (y * W + x) * 4;
            data[i] = 200 + 30 * e;
            data[i + 1] = 244 + 4 * e;
            data[i + 2] = 8 + 90 * e;
            data[i + 3] = a * 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const kPos = 1 - Math.exp(-dt * 4.5), kLvl = 1 - Math.exp(-dt * 4);
      m.x += (m.tx - m.x) * kPos;
      m.y += (m.ty - m.y) * kPos;
      m.a += (m.ta - m.a) * kLvl;
      paint(now / 1000);
      raf = m.ta > 0 || m.a > 0.003 ? requestAnimationFrame(tick) : 0; // keeps rippling while hovered
      if (!raf) paint(0);
    };
    const wake = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    scope.add(() => cancelAnimationFrame(raf));

    scope.on(host, "pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      m.tx = (e.clientX - r.left) * (host.clientWidth / r.width);
      m.ty = (e.clientY - r.top) * (host.clientHeight / r.height);
      if (m.a < 0.02) {
        // start under the cursor
        m.x = m.tx;
        m.y = m.ty;
      }
      m.ta = 1;
      wake();
    });
    scope.on(host, "pointerleave", () => {
      m.ta = 0;
      wake();
    });
    size();
    scope.on(window, "resize", size);
  });
}
